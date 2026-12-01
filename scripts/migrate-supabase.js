const { Client } = require("pg");
const bcrypt = require("bcryptjs");

const fs = require("fs");
const path = require("path");

const envPath = path.resolve(process.cwd(), ".env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=["']?(.*?)["']?$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2];
  }
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is required");

const client = new Client({
  connectionString,
  ssl: { rejectUnauthorized: true },
});

async function runMigration() {
  console.log("Connecting to Supabase PostgreSQL...");
  await client.connect();

  console.log("Creating tables...");
  // Users Table
  await client.query(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'GUEST',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
    CREATE UNIQUE INDEX IF NOT EXISTS users_phone_unique_idx
      ON users(phone) WHERE phone IS NOT NULL;
  `);

  // Rooms Table
  await client.query(`
    CREATE TABLE IF NOT EXISTS rooms (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      price INTEGER NOT NULL,
      image TEXT NOT NULL,
      guests TEXT NOT NULL,
      size TEXT NOT NULL,
      bed TEXT NOT NULL,
      description TEXT NOT NULL,
      amenities JSONB NOT NULL,
      total_rooms INTEGER DEFAULT 5,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Bookings Table
  await client.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      booking_number TEXT UNIQUE NOT NULL,
      user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
      user_email TEXT NOT NULL,
      room_id TEXT REFERENCES rooms(id),
      room_title TEXT NOT NULL,
      room_image TEXT NOT NULL,
      check_in TEXT NOT NULL,
      check_out TEXT NOT NULL,
      nights INTEGER NOT NULL,
      rooms_count INTEGER DEFAULT 1,
      assigned_room_numbers JSONB NOT NULL DEFAULT '[]'::jsonb,
      adults INTEGER DEFAULT 1,
      children INTEGER DEFAULT 0,
      room_price INTEGER NOT NULL,
      total_amount INTEGER NOT NULL,
      taxes INTEGER NOT NULL,
      grand_total INTEGER NOT NULL,
      status TEXT DEFAULT 'CONFIRMED',
      payment_method TEXT DEFAULT 'AT_HOTEL',
      payment_status TEXT DEFAULT 'PENDING',
      guest_name TEXT NOT NULL,
      guest_phone TEXT NOT NULL,
      guest_email TEXT NOT NULL,
      special_request TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await client.query(`
    ALTER TABLE bookings ADD COLUMN IF NOT EXISTS assigned_room_numbers JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE bookings ADD COLUMN IF NOT EXISTS hold_expires_at TIMESTAMP WITH TIME ZONE;
    ALTER TABLE bookings ADD COLUMN IF NOT EXISTS idempotency_key TEXT;
    ALTER TABLE bookings ADD COLUMN IF NOT EXISTS source TEXT DEFAULT 'DIRECT';
    CREATE UNIQUE INDEX IF NOT EXISTS bookings_idempotency_key_idx
      ON bookings(idempotency_key) WHERE idempotency_key IS NOT NULL;

    CREATE TABLE IF NOT EXISTS booking_holds (
      id TEXT PRIMARY KEY,
      room_id TEXT NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
      check_in TEXT NOT NULL,
      check_out TEXT NOT NULL,
      rooms_count INTEGER NOT NULL DEFAULT 1,
      expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
      idempotency_key TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS booking_holds_active_idx
      ON booking_holds(room_id, check_in, check_out, expires_at);

    CREATE TABLE IF NOT EXISTS blocked_dates (
      id TEXT PRIMARY KEY,
      room_id TEXT NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
      start_date TEXT NOT NULL,
      end_date TEXT NOT NULL,
      reason TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      actor_id TEXT,
      actor_role TEXT,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT,
      metadata JSONB,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log("Seeding rooms in Supabase...");
  const rooms = [
    {
      id: "room-standard-ac",
      slug: "standard-ac-room",
      title: "Standard AC Room",
      type: "Budget Deluxe",
      price: 1199,
      image: "/room-deluxe.jpg",
      guests: "2 Guests",
      size: "200 sq ft",
      bed: "Queen Bed",
      description:
        "Ideal for solo travelers or budget-conscious guests. Features whisper-quiet AC and pristine attached bathroom.",
      amenities: [
        "24/7 Generator Power Backup",
        "Air Conditioning (AC)",
        "Attached Private Bathroom with Hot Water",
        "Complimentary High-Speed Wi-Fi",
        "32 inch LED Satellite TV",
        "Daily Housekeeping and Fresh Linens",
        "In-Room Dining Service",
        "Free On-Site Vehicle Parking",
      ],
      total_rooms: 5,
    },
    {
      id: "room-deluxe-ac",
      slug: "deluxe-ac-room",
      title: "Deluxe AC Room",
      type: "Most Popular",
      price: 1499,
      image: "/room-super-deluxe.jpg",
      guests: "2 Guests",
      size: "240 sq ft",
      bed: "King Bed",
      description:
        "Our most requested room choice. Tasteful decor, work desk, and superior comfort for leisure or pilgrimage visits.",
      amenities: [
        "24/7 Generator Power Backup",
        "Climate Control Split AC",
        "Plush King-Sized Mattress",
        "Attached Bathroom with Geyser and Toiletries",
        "Ultra-Fast Wi-Fi Connection",
        "40 inch HD Smart TV",
        "Working Desk and Chair",
        "Electric Kettle and Tea Setup",
        "Round-the-clock Room Service",
        "Secure Gated Parking",
      ],
      total_rooms: 6,
    },
    {
      id: "room-super-deluxe",
      slug: "super-deluxe-room",
      title: "Super Deluxe Room",
      type: "Executive Comfort",
      price: 1999,
      image: "/luxury-room.jpg",
      guests: "2-3 Guests",
      size: "320 sq ft",
      bed: "King Bed + Plush Sofa",
      description:
        "Spacious layout with a dedicated sofa lounge, vanity dressing mirror, and peaceful courtyard views.",
      amenities: [
        "24/7 Generator Power Backup",
        "Silent Split Air Conditioning",
        "King Bed with Premium Quilt and Cushions",
        "Lounge Sofa Seating Area",
        "Spacious Wardrobe and Luggage Rack",
        "Attached Modern Bath with Rain Shower",
        "43 inch Smart LED TV with Streaming Apps",
        "High-Speed Wi-Fi",
        "Express In-House Dining Service",
        "Complimentary Bottled Mineral Water",
      ],
      total_rooms: 4,
    },
    {
      id: "room-family-suite",
      slug: "kohinoor-family-suite",
      title: "Kohinoor Family Suite",
      type: "Royal Living",
      price: 2799,
      image: "/room-executive-suite.jpg",
      guests: "4 Guests",
      size: "450 sq ft",
      bed: "2 Grand Queen Beds",
      description:
        "Designed for families and groups visiting Bhabua and Maa Mundeshwari. Unmatched space, dual ACs, and panoramic city outlook.",
      amenities: [
        "24/7 Generator Power Backup",
        "Dual Inverter AC Units",
        "Two Double Queen Beds for Family Comfort",
        "Large Living and Dining Seating Area",
        "50 inch 4K Smart TV",
        "Double Wardrobe and Full-Length Vanity",
        "Deluxe Bath with Water Heater and Premium Kits",
        "High-Speed Dedicated Wi-Fi",
        "Priority Concierge and Temple Cab Booking Support",
        "Secure Reserved Parking",
      ],
      total_rooms: 3,
    },
  ];

  for (const r of rooms) {
    await client.query(
      `
      INSERT INTO rooms (id, slug, title, type, price, image, guests, size, bed, description, amenities, total_rooms)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        price = EXCLUDED.price,
        image = EXCLUDED.image,
        amenities = EXCLUDED.amenities;
    `,
      [
        r.id,
        r.slug,
        r.title,
        r.type,
        r.price,
        r.image,
        r.guests,
        r.size,
        r.bed,
        r.description,
        JSON.stringify(r.amenities),
        r.total_rooms,
      ]
    );
  }

  // Seed default demo user
  const hashedPassword = bcrypt.hashSync("kohinoor123", 10);
  await client.query(
    `
    INSERT INTO users (id, name, email, phone, password, role)
    VALUES ($1, $2, $3, $4, $5, $6)
    ON CONFLICT (email) DO NOTHING;
  `,
    [
      "usr_guest_demo",
      "Kohinoor Guest",
      "guest@hotelkohinoor.com",
      "7739650099",
      hashedPassword,
      "GUEST",
    ]
  );

  console.log("MIGRATION_COMPLETED_SUCCESSFULLY");
  await client.end();
}

runMigration().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
