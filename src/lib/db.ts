import { randomUUID } from "node:crypto";
import { Pool, type PoolClient } from "pg";
import { getRoomBasePrice, getRoomCapacity, normalizeRoom } from "@/lib/room-pricing";
import { assignPhysicalRooms, getPhysicalRoomNumbers } from "@/lib/room-inventory";
import { DEFAULT_HOTEL_SETTINGS, type HotelSettings } from "@/lib/hotel-settings";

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

export interface AdminRoomItem extends RoomItem {
  isListed: boolean;
}

export interface BlockedDateItem {
  id: string;
  roomId: string;
  startDate: string;
  endDate: string;
  reason: string | null;
}

export interface ContactInquiryItem {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  subject: string;
  message: string;
  status: "NEW" | "CONTACTED" | "CLOSED";
  createdAt: string;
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

interface AdminBookingRow {
  id: string;
  booking_number: string;
  user_id: string;
  user_email: string;
  room_id: string;
  room_title: string;
  room_image: string;
  check_in: string;
  check_out: string;
  nights: number;
  rooms_count: number;
  assigned_room_numbers: string[] | null;
  adults: number;
  children: number;
  room_price: number;
  total_amount: number;
  taxes: number;
  grand_total: number;
  status: BookingItem["status"];
  payment_method: BookingItem["paymentMethod"];
  payment_status: BookingItem["paymentStatus"];
  guest_name: string;
  guest_phone: string;
  guest_email: string;
  special_request: string | null;
  created_at: Date | string;
}

function getListedRoomCapacity(roomId: string, configuredCapacity: number) {
  const physicalCount = getPhysicalRoomNumbers(roomId).length;
  return physicalCount ? Math.min(configuredCapacity, physicalCount) : configuredCapacity;
}

function mapAdminBooking(row: AdminBookingRow): BookingItem {
  return {
    id: row.id,
    bookingNumber: row.booking_number,
    userId: row.user_id,
    userEmail: row.user_email,
    roomId: row.room_id,
    roomTitle: row.room_title,
    roomImage: row.room_image,
    checkIn: row.check_in,
    checkOut: row.check_out,
    nights: row.nights,
    roomsCount: row.rooms_count,
    assignedRoomNumbers: row.assigned_room_numbers ?? [],
    adults: row.adults,
    children: row.children,
    roomPrice: row.room_price,
    totalAmount: row.total_amount,
    taxes: row.taxes,
    grandTotal: row.grand_total,
    status: row.status,
    paymentMethod: row.payment_method,
    paymentStatus: row.payment_status,
    guestName: row.guest_name,
    guestPhone: row.guest_phone,
    guestEmail: row.guest_email,
    specialRequest: row.special_request ?? undefined,
    createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : row.created_at,
  };
}

export class BookingUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BookingUnavailableError";
  }
}

export class BookingRateChangedError extends Error {
  constructor(readonly roomPrice: number) {
    super("The room rate changed. Review the new total and confirm again.");
    this.name = "BookingRateChangedError";
  }
}

async function getStayRestrictions(client: PoolClient, roomId: string, checkIn: string, checkOut: string) {
  const { rows: [row] } = await client.query<{ blocked: boolean; out_of_service: string[] }>(
    `SELECT EXISTS (
       SELECT 1 FROM blocked_dates
       WHERE room_id = $1 AND start_date < $3 AND end_date > $2
     ) AS blocked,
     ARRAY(
       SELECT DISTINCT room_number FROM room_outages
       WHERE room_id = $1 AND start_date < $3 AND end_date > $2
     ) AS out_of_service`,
    [roomId, checkIn, checkOut]
  );
  if (row.blocked) throw new BookingUnavailableError("Room is unavailable for the selected dates");
  return row.out_of_service;
}

const adminRoomsQuery = `SELECT r.id, r.slug, r.title, r.type, r.price, r.image, r.guests, r.size,
  r.bed, r.description, r.amenities, r.total_rooms,
  s.price AS override_price, s.total_rooms AS override_total_rooms,
  COALESCE(s.is_listed, TRUE) AS is_listed
  FROM rooms r
  LEFT JOIN admin_room_settings s ON s.room_id = r.id
  ORDER BY r.title ASC, r.id ASC`;

const adminBlockedDatesQuery = `SELECT id, room_id, start_date, end_date, reason
  FROM blocked_dates
  ORDER BY start_date ASC, room_id ASC`;

function mapAdminRoom(r: {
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
  amenities: string[] | string;
  total_rooms: number;
  override_price: number | null;
  override_total_rooms: number | null;
  is_listed: boolean;
}): AdminRoomItem {
  const normalized = normalizeRoom({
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
  return {
    ...normalized,
    price: r.override_price ?? normalized.price,
    totalRooms: getListedRoomCapacity(r.id, r.override_total_rooms ?? normalized.totalRooms),
    isListed: r.is_listed,
  };
}

function mapAdminBlockedDate(row: {
  id: string;
  room_id: string;
  start_date: string;
  end_date: string;
  reason: string | null;
}): BlockedDateItem {
  return {
    id: row.id,
    roomId: row.room_id,
    startDate: row.start_date,
    endDate: row.end_date,
    reason: row.reason,
  };
}

export const db = {
  getBookingByIdempotencyKey: async (key: string, userId: string): Promise<BookingItem | undefined> => {
    const res = await pool.query(
      `SELECT id, booking_number, user_id, user_email, room_id, room_title, room_image,
              check_in, check_out, nights, rooms_count, adults, children, room_price,
              total_amount, taxes, grand_total, status, payment_method, payment_status,
              guest_name, guest_phone, guest_email, special_request, created_at,
              assigned_room_numbers,
              idempotency_key
       FROM bookings WHERE idempotency_key = $1 AND user_id = $2 LIMIT 1`,
      [key, userId]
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
        `SELECT r.total_rooms, s.total_rooms AS override_total_rooms,
                COALESCE(s.is_listed, TRUE) AS is_listed
         FROM rooms r
         LEFT JOIN admin_room_settings s ON s.room_id = r.id
         WHERE r.id = $1
         FOR UPDATE OF r`,
        [roomId]
      );
      if (roomResult.rows.length === 0 || !roomResult.rows[0].is_listed) {
        await client.query("ROLLBACK");
        return undefined;
      }

      await client.query(
        "DELETE FROM booking_holds WHERE expires_at <= NOW()"
      );
      const outages = await getStayRestrictions(client, roomId, checkIn, checkOut);
      const occupied = await client.query(
        `SELECT
           COALESCE((SELECT SUM(rooms_count) FROM bookings
             WHERE room_id = $1 AND status = 'CONFIRMED'
             AND check_in < $3
             AND (check_out > $2 OR (check_in = check_out AND check_out = $2))), 0) +
           COALESCE((SELECT SUM(rooms_count) FROM booking_holds
             WHERE room_id = $1 AND check_in < $3 AND check_out > $2
             AND expires_at > NOW()), 0) AS occupied`,
        [roomId, checkIn, checkOut]
      );
      const configuredCapacity = roomResult.rows[0].override_total_rooms === null
        ? getRoomCapacity(roomId, Number(roomResult.rows[0].total_rooms || 0))
        : Number(roomResult.rows[0].override_total_rooms);
      const totalRooms = Math.min(
        configuredCapacity,
        getPhysicalRoomNumbers(roomId).filter((number) => !outages.includes(number)).length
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
        `SELECT r.id, r.slug, r.title, r.type, r.price, r.image, r.guests, r.size,
                r.bed, r.description, r.amenities, r.total_rooms,
                s.price AS override_price, s.total_rooms AS override_total_rooms
         FROM rooms r
         LEFT JOIN admin_room_settings s ON s.room_id = r.id
         WHERE COALESCE(s.is_listed, TRUE) = TRUE
         ORDER BY COALESCE(s.price, r.price) ASC`
      );
      return res.rows.map((r) => {
        const normalized = normalizeRoom({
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
        return {
          ...normalized,
          price: r.override_price ?? normalized.price,
          totalRooms: getListedRoomCapacity(r.id, r.override_total_rooms ?? normalized.totalRooms),
        };
      });
    } catch (err) {
      console.error("Error fetching rooms from PostgreSQL:", err);
      return [];
    }
  },

  getRoomById: async (id: string): Promise<RoomItem | undefined> => {
    try {
      const res = await pool.query(
        `SELECT r.id, r.slug, r.title, r.type, r.price, r.image, r.guests, r.size,
                r.bed, r.description, r.amenities, r.total_rooms,
                s.price AS override_price, s.total_rooms AS override_total_rooms
         FROM rooms r
         LEFT JOIN admin_room_settings s ON s.room_id = r.id
         WHERE (r.id = $1 OR r.slug = $1) AND COALESCE(s.is_listed, TRUE) = TRUE
         LIMIT 1`,
        [id]
      );
      if (res.rows.length === 0) return undefined;
      const r = res.rows[0];
      const normalized = normalizeRoom({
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
      return {
        ...normalized,
        price: r.override_price ?? normalized.price,
        totalRooms: getListedRoomCapacity(r.id, r.override_total_rooms ?? normalized.totalRooms),
      };
    } catch {
      return undefined;
    }
  },

  getAdminRooms: async (): Promise<AdminRoomItem[]> => {
    const result = await pool.query(adminRoomsQuery);
    return result.rows.map(mapAdminRoom);
  },

  getAdminRoomAvailability: async (): Promise<{ rooms: AdminRoomItem[]; blockedDates: BlockedDateItem[] }> => {
    const result = await pool.query(
      `SELECT
         (SELECT COALESCE(json_agg(r ORDER BY r.title, r.id), '[]'::json)
          FROM (${adminRoomsQuery}) r) AS rooms,
         (SELECT COALESCE(json_agg(d ORDER BY d.start_date, d.room_id), '[]'::json)
          FROM (${adminBlockedDatesQuery}) d) AS blocked_dates`
    );
    return {
      rooms: result.rows[0].rooms.map(mapAdminRoom),
      blockedDates: result.rows[0].blocked_dates.map(mapAdminBlockedDate),
    };
  },

  updateAdminRoom: async (
    roomId: string,
    values: { price: number; totalRooms: number; isListed: boolean }
  ): Promise<boolean> => {
    const res = await pool.query(
      `INSERT INTO admin_room_settings (room_id, price, total_rooms, is_listed, updated_at)
       SELECT id, $2, $3, $4, NOW() FROM rooms WHERE id = $1
       ON CONFLICT (room_id) DO UPDATE SET
         price = EXCLUDED.price,
         total_rooms = EXCLUDED.total_rooms,
         is_listed = EXCLUDED.is_listed,
         updated_at = NOW()
       RETURNING room_id`,
      [roomId, values.price, values.totalRooms, values.isListed]
    );
    return (res.rowCount ?? 0) > 0;
  },

  getAvailableRoomCounts: async (
    roomIds: string[],
    checkIn: string,
    checkOut: string
  ): Promise<Map<string, number>> => {
    if (roomIds.length === 0) return new Map();

    const result = await pool.query(
      `SELECT r.id, r.total_rooms, s.total_rooms AS override_total_rooms,
              EXISTS (
                SELECT 1 FROM blocked_dates d
                WHERE d.room_id = r.id AND d.start_date < $3 AND d.end_date > $2
              ) AS blocked,
              ARRAY(
                SELECT DISTINCT d.room_number FROM room_outages d
                WHERE d.room_id = r.id AND d.start_date < $3 AND d.end_date > $2
              ) AS out_of_service,
              (SELECT COALESCE(SUM(b.rooms_count), 0) FROM bookings b
               WHERE b.room_id = r.id AND b.status = 'CONFIRMED'
                 AND b.check_in < $3
                 AND (b.check_out > $2 OR (b.check_in = b.check_out AND b.check_out = $2))) AS occupied,
              (SELECT COALESCE(SUM(h.rooms_count), 0) FROM booking_holds h
               WHERE h.room_id = r.id AND h.expires_at > NOW()
                 AND h.check_in < $3 AND h.check_out > $2) AS held
       FROM rooms r
       LEFT JOIN admin_room_settings s ON s.room_id = r.id
       WHERE r.id = ANY($1) AND COALESCE(s.is_listed, TRUE)`,
      [roomIds, checkIn, checkOut]
    );

    return new Map(result.rows.map((room) => {
      if (room.blocked) return [room.id, 0];

      const configuredCapacity = room.override_total_rooms === null
        ? getRoomCapacity(room.id, Number(room.total_rooms || 0))
        : Number(room.override_total_rooms);
      const availablePhysical = getPhysicalRoomNumbers(room.id).filter((number) => !room.out_of_service.includes(number));
      const capacity = Math.min(configuredCapacity, availablePhysical.length);
      return [room.id, Math.max(capacity - Number(room.occupied) - Number(room.held), 0)];
    }));
  },

  // Users
  issueGuestPasswordReset: async (email: string, challenge: string, digest: string, resend: boolean) => {
    const result = await pool.query<{ status: "issued" | "unregistered" | "stale" | "limited" }>(
      `WITH guest AS (
         SELECT id FROM users
         WHERE lower(email) = $1 AND role = 'GUEST'
           AND (SELECT count(*) FROM users WHERE lower(email) = $1) = 1
       ), candidate AS (
         SELECT id FROM guest WHERE NOT $4 OR EXISTS (
           SELECT 1 FROM guest_password_reset_codes WHERE user_id = guest.id AND challenge = $2
         )
       ), issued AS (
         INSERT INTO guest_password_reset_codes AS reset (user_id, email, challenge, digest)
         SELECT id, $1, $2, $3 FROM candidate
         ON CONFLICT (user_id) DO UPDATE SET
           email = EXCLUDED.email, challenge = EXCLUDED.challenge, digest = EXCLUDED.digest,
           reset_digest = NULL, attempts = 0, sent_at = now(), expires_at = EXCLUDED.expires_at,
           window_start = CASE WHEN reset.window_start <= now() - interval '1 hour'
             THEN now() ELSE reset.window_start END,
           sends = CASE WHEN reset.window_start <= now() - interval '1 hour'
             THEN 1 ELSE reset.sends + 1 END
         WHERE reset.sent_at <= now() - interval '1 minute'
           AND (NOT $4 OR reset.challenge = EXCLUDED.challenge)
           AND (reset.sends < 5 OR reset.window_start <= now() - interval '1 hour')
         RETURNING user_id
       )
       SELECT CASE
         WHEN EXISTS (SELECT 1 FROM issued) THEN 'issued'
         WHEN NOT EXISTS (SELECT 1 FROM guest) THEN 'unregistered'
         WHEN NOT EXISTS (SELECT 1 FROM candidate) THEN 'stale'
         ELSE 'limited'
       END AS status`,
      [email, challenge, digest, resend]
    );
    return result.rows[0].status;
  },

  verifyGuestPasswordReset: async (email: string, challenge: string, digest: string, resetDigest: string) => {
    const result = await pool.query<{ verified: boolean }>(
      `UPDATE guest_password_reset_codes
       SET attempts = attempts + 1,
           reset_digest = CASE WHEN digest = $3 THEN $4 END,
           expires_at = CASE WHEN digest = $3 THEN now() + interval '10 minutes' ELSE expires_at END
       WHERE email = $1 AND challenge = $2 AND expires_at > now()
         AND attempts < 5 AND reset_digest IS NULL
       RETURNING reset_digest IS NOT NULL AS verified`,
      [email, challenge, digest, resetDigest]
    );
    return result.rows[0]?.verified === true;
  },

  resetGuestPassword: async (email: string, challenge: string, resetDigest: string, hashPassword: () => Promise<string>) => {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const consumed = await client.query<{ user_id: string }>(
        `UPDATE guest_password_reset_codes SET reset_digest = NULL, attempts = 5
         WHERE email = $1 AND challenge = $2 AND reset_digest = $3 AND expires_at > now()
         RETURNING user_id`,
        [email, challenge, resetDigest]
      );
      const user = consumed.rows[0];
      let updated = false;
      if (user) {
        const result = await client.query(
          "UPDATE users SET password = $3 WHERE id = $1 AND lower(email) = $2 AND role = 'GUEST'",
          [user.user_id, email, await hashPassword()]
        );
        updated = result.rowCount === 1;
      }
      await client.query("COMMIT");
      return updated;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  },

  issueGuestSignupCode: async (email: string, challenge: string, digest: string) => {
    const result = await pool.query(
      `INSERT INTO guest_signup_codes (email, challenge, digest)
       VALUES ($1, $2, $3)
       ON CONFLICT (email) DO UPDATE SET
         challenge = EXCLUDED.challenge,
         digest = EXCLUDED.digest,
         attempts = 0,
         sent_at = now(),
         expires_at = EXCLUDED.expires_at,
         window_start = CASE WHEN guest_signup_codes.window_start <= now() - interval '1 hour'
           THEN now() ELSE guest_signup_codes.window_start END,
         sends = CASE WHEN guest_signup_codes.window_start <= now() - interval '1 hour'
           THEN 1 ELSE guest_signup_codes.sends + 1 END
       WHERE guest_signup_codes.sent_at <= now() - interval '1 minute'
         AND (guest_signup_codes.sends < 5 OR guest_signup_codes.window_start <= now() - interval '1 hour')`,
      [email, challenge, digest]
    );
    return result.rowCount === 1;
  },

  verifyGuestSignup: async (
    signup: { email: string; challenge: string; digest: string; name: string },
    hashPassword: () => Promise<string>
  ) => {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const attempt = await client.query<{ matches: boolean }>(
        `UPDATE guest_signup_codes SET attempts = attempts + 1
         WHERE email = $1 AND challenge = $2 AND expires_at > now() AND attempts < 5
         RETURNING digest = $3 AS matches`,
        [signup.email, signup.challenge, signup.digest]
      );

      let created = false;
      if (attempt.rows[0]?.matches) {
        const result = await client.query(
          `INSERT INTO users (id, name, email, password, role, created_at)
           SELECT $1, $2, $3, $4, 'GUEST', now()
           WHERE NOT EXISTS (SELECT 1 FROM users WHERE lower(email) = $3)
           ON CONFLICT (email) DO NOTHING`,
          [`usr_${randomUUID()}`, signup.name, signup.email, await hashPassword()]
        );
        await client.query("DELETE FROM guest_signup_codes WHERE email = $1", [signup.email]);
        created = result.rowCount === 1;
      }

      await client.query("COMMIT");
      return created;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  },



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

  getUserPasswordHashById: async (id: string): Promise<string | undefined> => {
    const result = await pool.query(
      "SELECT password FROM users WHERE id = $1 LIMIT 1",
      [id]
    );
    return result.rows[0]?.password;
  },

  // Bookings
  getAdminBookings: async ({
    search,
    status,
    limit,
    offset,
  }: {
    search: string;
    status: BookingItem["status"] | "ALL";
    limit: number;
    offset: number;
  }): Promise<{ bookings: BookingItem[]; total: number }> => {
    const conditions: string[] = [];
    const values: (string | number)[] = [];

    if (status !== "ALL") {
      values.push(status);
      conditions.push(`status = $${values.length}`);
    }
    if (search) {
      values.push(`%${search}%`);
      const searchParam = `$${values.length}`;
      conditions.push(
        `(booking_number ILIKE ${searchParam}
          OR guest_name ILIKE ${searchParam}
          OR guest_phone ILIKE ${searchParam}
          OR guest_email ILIKE ${searchParam}
          OR room_title ILIKE ${searchParam})`
      );
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const result = await pool.query<AdminBookingRow & { total: string }>(
      `WITH matching AS NOT MATERIALIZED (
         SELECT id, booking_number, user_id, user_email, room_id, room_title, room_image,
                check_in, check_out, nights, rooms_count, assigned_room_numbers,
                adults, children, room_price, total_amount, taxes, grand_total,
                status, payment_method, payment_status, guest_name, guest_phone,
                guest_email, special_request, created_at
         FROM bookings
         ${where}
       )
       SELECT page.*, totals.total
       FROM (SELECT COUNT(*) AS total FROM matching) totals
       LEFT JOIN (
         SELECT * FROM matching
         ORDER BY created_at DESC, id DESC
         LIMIT $${values.length + 1} OFFSET $${values.length + 2}
       ) page ON TRUE
       ORDER BY page.created_at DESC, page.id DESC`,
      [...values, limit, offset]
    );

    return {
      bookings: result.rows.filter((row) => row.id !== null).map(mapAdminBooking),
      total: Number(result.rows[0].total),
    };
  },

  getUserBookings: async (userId: string): Promise<BookingItem[]> => {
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
        `SELECT r.total_rooms, s.total_rooms AS override_total_rooms, r.price, s.price AS override_price, COALESCE(s.is_listed, TRUE) AS is_listed
         FROM rooms r LEFT JOIN admin_room_settings s ON r.id = s.room_id
         WHERE r.id = $1 FOR UPDATE OF r`,
        [booking.roomId]
      );
      if (roomResult.rows.length === 0) {
        throw new Error("Selected room not found");
      }

      if (!roomResult.rows[0].is_listed) {
        throw new BookingUnavailableError("Room is no longer listed for booking");
      }
      const { price, override_price } = roomResult.rows[0];
      const currentRate = override_price ?? getRoomBasePrice(booking.roomId, price);
      if (currentRate !== booking.roomPrice) throw new BookingRateChangedError(currentRate);

      const outages = await getStayRestrictions(client, booking.roomId, booking.checkIn, booking.checkOut);

      const overlapResult = await client.query(
        `SELECT rooms_count, assigned_room_numbers
         FROM bookings
         WHERE room_id = $1 AND status = 'CONFIRMED'
           AND check_in < $3
           AND (check_out > $2 OR (check_in = check_out AND check_out = $2))`,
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
      const physicalRoomCount = getPhysicalRoomNumbers(booking.roomId).filter((number) => !outages.includes(number)).length;
      const settings = roomResult.rows[0];
      const totalRooms = Math.min(
        settings.override_total_rooms ?? getRoomCapacity(booking.roomId, Number(settings.total_rooms || 0)),
        physicalRoomCount
      );
      const occupied = overlapResult.rows.reduce(
        (sum, row) => sum + Number(row.rooms_count || 0),
        Number(holdResult.rows[0].held || 0)
      );
      const assignedRoomNumbers = assignPhysicalRooms(
        booking.roomId,
        booking.roomsCount,
        overlapResult.rows.map((row) => ({
          roomsCount: Number(row.rooms_count || 0),
          assignedRoomNumbers: row.assigned_room_numbers ?? [],
        })),
        Number(holdResult.rows[0].held || 0),
        outages
      );
      if (!assignedRoomNumbers || occupied + booking.roomsCount > totalRooms) {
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

  cancelBooking: async (
    bookingId: string,
    userId: string
  ): Promise<"cancelled" | "deadline_passed" | "not_cancellable"> => {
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
    if (res.rowCount !== null && res.rowCount > 0) return "cancelled";

    const existing = await pool.query(
      `SELECT 1
       FROM bookings
       WHERE id = $1 AND user_id = $2 AND status = 'CONFIRMED'
       LIMIT 1`,
      [bookingId, userId]
    );
    return existing.rowCount ? "deadline_passed" : "not_cancellable";
  },

  cancelBookingByAdmin: async (bookingId: string): Promise<boolean> => {
    const res = await pool.query(
      `UPDATE bookings
       SET status = 'CANCELLED'
       WHERE id = $1 AND status = 'CONFIRMED'
       RETURNING id`,
      [bookingId]
    );
    return (res.rowCount ?? 0) > 0;
  },

  getAdminOverview: async () => {
    const result = await pool.query(
      `SELECT *
       FROM (
         SELECT COUNT(*) FILTER (WHERE status = 'CONFIRMED')::int AS confirmed_bookings,
                COUNT(*) FILTER (WHERE status = 'CANCELLED')::int AS cancelled_bookings,
                COUNT(*) FILTER (
                  WHERE payment_method = 'UPI' AND payment_status = 'PENDING'
                )::int AS pending_upi,
                COUNT(*) FILTER (
                  WHERE status = 'CONFIRMED'
                    AND check_in::date = (NOW() AT TIME ZONE 'Asia/Kolkata')::date
                )::int AS arrivals_today
         FROM bookings
       ) booking_counts
       CROSS JOIN (
         SELECT COUNT(*) FILTER (WHERE COALESCE(s.is_listed, TRUE))::int AS listed_rooms,
                COUNT(*)::int AS total_rooms
         FROM rooms r
         LEFT JOIN admin_room_settings s ON s.room_id = r.id
       ) room_counts
       CROSS JOIN (
         SELECT COUNT(*) FILTER (WHERE status = 'NEW')::int AS new_inquiries,
                COUNT(*)::int AS total_inquiries
         FROM contact_inquiries
       ) inquiry_counts`
    );
    return result.rows[0];
  },

  getAdminBlockedDates: async (): Promise<BlockedDateItem[]> => {
    const result = await pool.query(adminBlockedDatesQuery);
    return result.rows.map(mapAdminBlockedDate);
  },

  createBlockedDate: async (values: {
    roomId: string;
    startDate: string;
    endDate: string;
    reason: string | null;
  }): Promise<BlockedDateItem | undefined> => {
    const result = await pool.query(
      `INSERT INTO blocked_dates (id, room_id, start_date, end_date, reason)
       SELECT $1, id, $3, $4, $5 FROM rooms WHERE id = $2
       RETURNING id, room_id, start_date, end_date, reason`,
      [randomUUID(), values.roomId, values.startDate, values.endDate, values.reason]
    );
    const row = result.rows[0];
    if (!row) return undefined;
    return {
      id: row.id,
      roomId: row.room_id,
      startDate: row.start_date,
      endDate: row.end_date,
      reason: row.reason,
    };
  },

  deleteBlockedDate: async (id: string): Promise<boolean> => {
    const result = await pool.query(
      "DELETE FROM blocked_dates WHERE id = $1 RETURNING id",
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  },

  createContactInquiry: async (values: {
    name: string;
    phone: string;
    email: string | null;
    subject: string;
    message: string;
  }): Promise<string> => {
    const id = randomUUID();
    await pool.query(
      `INSERT INTO contact_inquiries (id, name, phone, email, subject, message)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [id, values.name, values.phone, values.email, values.subject, values.message]
    );
    return id;
  },

  getAdminInquiries: async (): Promise<ContactInquiryItem[]> => {
    const result = await pool.query(
      `SELECT id, name, phone, email, subject, message, status, created_at
       FROM contact_inquiries
       ORDER BY created_at DESC
       LIMIT 250`
    );
    return result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      phone: row.phone,
      email: row.email,
      subject: row.subject,
      message: row.message,
      status: row.status,
      createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : row.created_at,
    }));
  },

  updateInquiryStatus: async (
    id: string,
    status: ContactInquiryItem["status"]
  ): Promise<boolean> => {
    const result = await pool.query(
      `UPDATE contact_inquiries
       SET status = $2, updated_at = NOW()
       WHERE id = $1
       RETURNING id`,
      [id, status]
    );
    return (result.rowCount ?? 0) > 0;
  },

  getHotelSettings: async (): Promise<HotelSettings> => {
    const result = await pool.query(
      "SELECT setting_key, setting_value FROM site_settings"
    );
    const settings = { ...DEFAULT_HOTEL_SETTINGS };
    for (const row of result.rows) {
      if (row.setting_key in settings) {
        settings[row.setting_key as keyof HotelSettings] = row.setting_value;
      }
    }
    return settings;
  },

  updateHotelSettings: async (settings: HotelSettings): Promise<void> => {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      for (const [key, value] of Object.entries(settings)) {
        await client.query(
          `INSERT INTO site_settings (setting_key, setting_value, updated_at)
           VALUES ($1, $2, NOW())
           ON CONFLICT (setting_key) DO UPDATE SET
             setting_value = EXCLUDED.setting_value,
             updated_at = NOW()`,
          [key, value]
        );
      }
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  },
};
