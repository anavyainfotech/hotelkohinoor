import { Pool } from "pg";
import { getRoomCapacity, normalizeRoom } from "@/lib/room-pricing";
import { assignPhysicalRooms, getPhysicalRoomNumbers } from "@/lib/room-inventory";

const connectionString =
  process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required");
}

// Singleton PostgreSQL Connection Pool for Next.js
declare global {
  var _pgPool: Pool | undefined;
}

const pool =
  global._pgPool ||
  new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
  });

global._pgPool = pool;

export interface RoomItem {
  id: string;
  slug: string;
  title: string;
  type: string;
  price: number;
  image: string;
  guests: string;
  size: string;
  bed: string;
  description: string;
  amenities: string[];
  totalRooms: number;
}

export interface UserItem {
  id: string;
  name: string;
  email: string;
  phone?: string;
  password: string; // hashed
  role: "GUEST" | "ADMIN";
  createdAt: string;
}

export interface BookingItem {
  id: string;
  bookingNumber: string;
  userId: string;
  userEmail: string;
  roomId: string;
  roomTitle: string;
  roomImage: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  roomsCount: number;
  assignedRoomNumbers: string[];
  adults: number;
  children: number;
  roomPrice: number;
  totalAmount: number;
  taxes: number;
  grandTotal: number;
  status: "CONFIRMED" | "CANCELLED" | "COMPLETED";
  paymentMethod: "AT_HOTEL" | "ONLINE" | "UPI";
  paymentStatus: "PENDING" | "PAID";
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  specialRequest?: string;
  createdAt: string;
  idempotencyKey?: string;
  holdExpiresAt?: string;
}

export class BookingUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BookingUnavailableError";
  }
}

export const db = {
  getBookingByIdempotencyKey: async (key: string): Promise<BookingItem | undefined> => {
    const res = await pool.query(
      `SELECT id, booking_number, user_id, user_email, room_id, room_title, room_image,
              check_in, check_out, nights, rooms_count, adults, children, room_price,
              total_amount, taxes, grand_total, status, payment_method, payment_status,
              guest_name, guest_phone, guest_email, special_request, created_at,
              assigned_room_numbers,
              idempotency_key
       FROM bookings WHERE idempotency_key = $1 LIMIT 1`,
      [key]
    );
    if (res.rows.length === 0) return undefined;
    const b = res.rows[0];
    return {
      id: b.id,
      bookingNumber: b.booking_number,
      userId: b.user_id,
      userEmail: b.user_email,
      roomId: b.room_id,
      roomTitle: b.room_title,
      roomImage: b.room_image,
      checkIn: b.check_in,
      checkOut: b.check_out,
      nights: b.nights,
      roomsCount: b.rooms_count,
      assignedRoomNumbers: b.assigned_room_numbers ?? [],
      adults: b.adults,
      children: b.children,
      roomPrice: b.room_price,
      totalAmount: b.total_amount,
      taxes: b.taxes,
      grandTotal: b.grand_total,
      status: b.status,
      paymentMethod: b.payment_method,
      paymentStatus: b.payment_status,
      guestName: b.guest_name,
      guestPhone: b.guest_phone,
      guestEmail: b.guest_email,
      specialRequest: b.special_request,
      createdAt: b.created_at,
      idempotencyKey: b.idempotency_key,
    };
  },

  createRoomHold: async (
    roomId: string,
    checkIn: string,
    checkOut: string,
    roomsCount: number,
    idempotencyKey?: string
  ): Promise<{ holdId: string; expiresAt: string } | undefined> => {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const roomResult = await client.query(
        "SELECT total_rooms FROM rooms WHERE id = $1 FOR UPDATE",
        [roomId]
      );
      if (roomResult.rows.length === 0) return undefined;

      await client.query(
        "DELETE FROM booking_holds WHERE expires_at <= NOW()"
      );
      const occupied = await client.query(
        `SELECT
           COALESCE((SELECT SUM(rooms_count) FROM bookings
             WHERE room_id = $1 AND status = 'CONFIRMED'
             AND check_in < $3 AND check_out > $2), 0) +
           COALESCE((SELECT SUM(rooms_count) FROM booking_holds
             WHERE room_id = $1 AND check_in < $3 AND check_out > $2
             AND expires_at > NOW()), 0) AS occupied`,
        [roomId, checkIn, checkOut]
      );
      const totalRooms = Math.min(
        getRoomCapacity(roomId, Number(roomResult.rows[0].total_rooms || 0)),
        getPhysicalRoomNumbers(roomId).length
      );
      if (Number(occupied.rows[0].occupied) + roomsCount > totalRooms) {
        throw new BookingUnavailableError("Not enough rooms available");
      }

      const holdId = `hold_${Math.random().toString(36).slice(2, 12)}`;
      const expiresAt = new Date(Date.now() + 12 * 60 * 1000).toISOString();
      await client.query(
        `INSERT INTO booking_holds
          (id, room_id, check_in, check_out, rooms_count, expires_at, idempotency_key)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [holdId, roomId, checkIn, checkOut, roomsCount, expiresAt, idempotencyKey || null]
      );
      await client.query("COMMIT");
      return { holdId, expiresAt };
    } catch (error) {
      await client.query("ROLLBACK");
      if (error instanceof BookingUnavailableError) throw error;
      throw error;
    } finally {
      client.release();
    }
  },
  // Rooms
  getRooms: async (): Promise<RoomItem[]> => {
    try {
      const res = await pool.query(
        "SELECT id, slug, title, type, price, image, guests, size, bed, description, amenities, total_rooms FROM rooms ORDER BY price ASC"
      );
      return res.rows.map((r) => normalizeRoom({
        id: r.id,
        slug: r.slug,
        title: r.title,
        type: r.type,
        price: r.price,
        image: r.image,
        guests: r.guests,
        size: r.size,
        bed: r.bed,
        description: r.description,
        amenities: typeof r.amenities === "string" ? JSON.parse(r.amenities) : r.amenities,
        totalRooms: r.total_rooms,
      }));
    } catch (err) {
      console.error("Error fetching rooms from Supabase:", err);
      return [];
    }
  },

  getRoomById: async (id: string): Promise<RoomItem | undefined> => {
    try {
      const res = await pool.query(
        "SELECT id, slug, title, type, price, image, guests, size, bed, description, amenities, total_rooms FROM rooms WHERE id = $1 OR slug = $1 LIMIT 1",
        [id]
      );
      if (res.rows.length === 0) return undefined;
      const r = res.rows[0];
      return normalizeRoom({
        id: r.id,
        slug: r.slug,
        title: r.title,
        type: r.type,
        price: r.price,
        image: r.image,
        guests: r.guests,
        size: r.size,
        bed: r.bed,
        description: r.description,
        amenities: typeof r.amenities === "string" ? JSON.parse(r.amenities) : r.amenities,
        totalRooms: r.total_rooms,
      });
    } catch {
      return undefined;
    }
  },

  getAvailableRoomCount: async (
    roomId: string,
    checkIn: string,
    checkOut: string
  ): Promise<number> => {
    const roomResult = await pool.query(
      "SELECT total_rooms FROM rooms WHERE id = $1",
      [roomId]
    );
    if (roomResult.rows.length === 0) return 0;

    const bookingResult = await pool.query(
      `SELECT COALESCE(SUM(rooms_count), 0) AS occupied
       FROM bookings
       WHERE room_id = $1
         AND status = 'CONFIRMED'
         AND check_in < $3
         AND check_out > $2`,
      [roomId, checkIn, checkOut]
    );

    const holdResult = await pool.query(
      `SELECT COALESCE(SUM(rooms_count), 0) AS held
       FROM booking_holds
       WHERE room_id = $1
         AND check_in < $3
         AND check_out > $2
         AND expires_at > NOW()`,
      [roomId, checkIn, checkOut]
    );

    const totalRooms = getRoomCapacity(roomId, Number(roomResult.rows[0].total_rooms || 0));
    const occupied = Number(bookingResult.rows[0].occupied || 0);
    const held = Number(holdResult.rows[0].held || 0);
    return Math.max(totalRooms - occupied - held, 0);
  },

  // Users
  getUserByPhoneOrEmail: async (identifier: string): Promise<UserItem | undefined> => {
    try {
      const clean = identifier.trim();
      const res = await pool.query(
        "SELECT id, name, email, phone, password, role, created_at FROM users WHERE phone = $1 OR LOWER(email) = LOWER($1) LIMIT 1",
        [clean]
      );
      if (res.rows.length === 0) return undefined;
      const u = res.rows[0];
      return {
        id: u.id,
        name: u.name,
        email: u.email,
        phone: u.phone,
        password: u.password,
        role: u.role,
        createdAt: u.created_at,
      };
    } catch {
      return undefined;
    }
  },

  getUserByEmail: async (email: string): Promise<UserItem | undefined> => {
    try {
      const res = await pool.query(
        "SELECT id, name, email, phone, password, role, created_at FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1",
        [email]
      );
      if (res.rows.length === 0) return undefined;
      const u = res.rows[0];
      return {
        id: u.id,
        name: u.name,
        email: u.email,
        phone: u.phone,
        password: u.password,
        role: u.role,
        createdAt: u.created_at,
      };
    } catch {
      return undefined;
    }
  },

  getUserById: async (id: string): Promise<UserItem | undefined> => {
    try {
      const res = await pool.query(
        "SELECT id, name, email, phone, password, role, created_at FROM users WHERE id = $1 LIMIT 1",
        [id]
      );
      if (res.rows.length === 0) return undefined;
      const u = res.rows[0];
      return {
        id: u.id,
        name: u.name,
        email: u.email,
        phone: u.phone,
        password: u.password,
        role: u.role,
        createdAt: u.created_at,
      };
    } catch {
      return undefined;
    }
  },

  createUser: async (user: Omit<UserItem, "id" | "createdAt">): Promise<UserItem> => {
    const id = "usr_" + Math.random().toString(36).substring(2, 10);
    const createdAt = new Date().toISOString();
    await pool.query(
      `INSERT INTO users (id, name, email, phone, password, role, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [id, user.name, user.email, user.phone || null, user.password, user.role || "GUEST", createdAt]
    );
    return {
      id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      password: user.password,
      role: user.role,
      createdAt,
    };
  },

  updateUserPassword: async (id: string, hashedPassword: string): Promise<void> => {
    await pool.query(
      "UPDATE users SET password = $1 WHERE id = $2",
      [hashedPassword, id]
    );
  },

  // Bookings
  getUserBookings: async (userId: string, userPhone?: string, userEmail?: string): Promise<BookingItem[]> => {
    try {
      const res = await pool.query(
        `SELECT id, booking_number, user_id, user_email, room_id, room_title, room_image,
                check_in, check_out, nights, rooms_count, adults, children, room_price,
                total_amount, taxes, grand_total, status, payment_method, payment_status,
                guest_name, guest_phone, guest_email, special_request, created_at,
                assigned_room_numbers
         FROM bookings
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [userId]
      );
      return res.rows.map((b) => ({
        id: b.id,
        bookingNumber: b.booking_number,
        userId: b.user_id,
        userEmail: b.user_email,
        roomId: b.room_id,
        roomTitle: b.room_title,
        roomImage: b.room_image,
        checkIn: b.check_in,
        checkOut: b.check_out,
        nights: b.nights,
        roomsCount: b.rooms_count,
        assignedRoomNumbers: b.assigned_room_numbers ?? [],
        adults: b.adults,
        children: b.children,
        roomPrice: b.room_price,
        totalAmount: b.total_amount,
        taxes: b.taxes,
        grandTotal: b.grand_total,
        status: b.status,
        paymentMethod: b.payment_method,
        paymentStatus: b.payment_status,
        guestName: b.guest_name,
        guestPhone: b.guest_phone,
        guestEmail: b.guest_email,
        specialRequest: b.special_request,
        createdAt: b.created_at,
      }));
    } catch (err) {
      console.error("Error fetching bookings:", err);
      return [];
    }
  },

  createBooking: async (
    booking: Omit<BookingItem, "id" | "bookingNumber" | "createdAt" | "assignedRoomNumbers">
  ): Promise<BookingItem> => {
    const id = "bkg_" + Math.random().toString(36).substring(2, 11);
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const bookingNumber = `KH-8211-${randomSuffix}`;
    const createdAt = new Date().toISOString();
    const client = await pool.connect();

    try {
      await client.query("BEGIN");
      const roomResult = await client.query(
        "SELECT total_rooms FROM rooms WHERE id = $1 FOR UPDATE",
        [booking.roomId]
      );
      if (roomResult.rows.length === 0) {
        throw new Error("Selected room not found");
      }

      const overlapResult = await client.query(
        `SELECT rooms_count, assigned_room_numbers
         FROM bookings
         WHERE room_id = $1 AND status = 'CONFIRMED'
           AND check_in < $3 AND check_out > $2`,
        [booking.roomId, booking.checkIn, booking.checkOut]
      );
      const holdResult = await client.query(
        `SELECT COALESCE(SUM(rooms_count), 0) AS held
         FROM booking_holds
         WHERE room_id = $1 AND expires_at > NOW()
           AND check_in < $3 AND check_out > $2
           AND idempotency_key IS DISTINCT FROM $4`,
        [booking.roomId, booking.checkIn, booking.checkOut, booking.idempotencyKey || null]
      );
      const physicalRoomCount = getPhysicalRoomNumbers(booking.roomId).length;
      const totalRooms = Math.min(
        getRoomCapacity(booking.roomId, Number(roomResult.rows[0].total_rooms || 0)),
        physicalRoomCount
      );
      const assignedRoomNumbers = assignPhysicalRooms(
        booking.roomId,
        booking.roomsCount,
        overlapResult.rows.map((row) => ({
          roomsCount: Number(row.rooms_count || 0),
          assignedRoomNumbers: row.assigned_room_numbers ?? [],
        })),
        Number(holdResult.rows[0].held || 0)
      );
      if (!assignedRoomNumbers || assignedRoomNumbers.length > totalRooms) {
        const occupied = overlapResult.rows.reduce(
          (sum, row) => sum + Number(row.rooms_count || 0),
          Number(holdResult.rows[0].held || 0)
        );
        throw new BookingUnavailableError(
          `Only ${Math.max(totalRooms - occupied, 0)} room(s) are available for these dates`
        );
      }

      await client.query(
        `INSERT INTO bookings (
          id, booking_number, user_id, user_email, room_id, room_title, room_image,
          check_in, check_out, nights, rooms_count, adults, children, room_price,
          total_amount, taxes, grand_total, status, payment_method, payment_status,
          guest_name, guest_phone, guest_email, special_request, created_at,
          idempotency_key, assigned_room_numbers
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27)`,
        [
          id,
          bookingNumber,
          booking.userId,
          booking.userEmail,
          booking.roomId,
          booking.roomTitle,
          booking.roomImage,
          booking.checkIn,
          booking.checkOut,
          booking.nights,
          booking.roomsCount,
          booking.adults,
          booking.children,
          booking.roomPrice,
          booking.totalAmount,
          booking.taxes,
          booking.grandTotal,
          booking.status || "CONFIRMED",
          booking.paymentMethod || "AT_HOTEL",
          booking.paymentStatus || "PENDING",
          booking.guestName,
          booking.guestPhone,
          booking.guestEmail,
          booking.specialRequest || null,
          createdAt,
          booking.idempotencyKey || null,
          JSON.stringify(assignedRoomNumbers),
        ]
      );
      await client.query(
        `DELETE FROM booking_holds
         WHERE room_id = $1
           AND idempotency_key = $2`,
        [booking.roomId, booking.idempotencyKey || null]
      );
      await client.query("COMMIT");

      return {
        ...booking,
        assignedRoomNumbers,
        id,
        bookingNumber,
        createdAt,
      };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  },

  cancelBooking: async (bookingId: string, userId: string): Promise<boolean> => {
    try {
      const res = await pool.query(
        `UPDATE bookings
         SET status = 'CANCELLED'
         WHERE id = $1
           AND user_id = $2
           AND status = 'CONFIRMED'
           AND (check_in::timestamp + INTERVAL '12 hours') AT TIME ZONE 'Asia/Kolkata'
               > (NOW() AT TIME ZONE 'Asia/Kolkata') + INTERVAL '24 hours'
         RETURNING id`,
        [bookingId, userId]
      );
      return res.rowCount !== null && res.rowCount > 0;
    } catch {
      return false;
    }
  },
};
