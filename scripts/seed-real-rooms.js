const { Client } = require("pg");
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
  ssl: { rejectUnauthorized: false },
});

const realRooms = [
  {
    id: "room-super-deluxe-ac",
    slug: "super-deluxe-ac-room",
    title: "Super Deluxe AC Room",
    type: "Premium Luxury",
    price: 2499,
    image: "/luxury-room.jpg",
    guests: "2-3 Guests",
    size: "320 sq ft",
    bed: "King Bed + Plush Seating",
    description: "Premium hotel suites (Rooms 112 and 114) featuring high-end split AC, superior comfort mattress, elegant decor, and 24/7 hot geyser water.",
    amenities: [
      "Rooms: 112, 114 (1st Floor)",
      "Silent Split Air Conditioning (AC)",
      "King Size Luxury Bed",
      "Attached Western Bathroom with Geyser",
      "43-inch Smart LED TV",
      "Free High-Speed Wi-Fi",
      "24/7 Power Generator Backup",
      "Round-the-clock Room Service",
      "Daily Housekeeping & Fresh Linens",
      "Free Secure Parking",
      "Complimentary Breakfast",
      "Free Bath Kit",
      "Complimentary Driver / Staff Room",
      "In-Room Food Service"
    ],
    total_rooms: 2
  },
  {
    id: "room-deluxe-double-ac",
    slug: "deluxe-double-ac-room",
    title: "Deluxe Double AC Room",
    type: "Most Popular",
    price: 1799,
    image: "/room-super-deluxe.jpg",
    guests: "2-3 Guests",
    size: "260 sq ft",
    bed: "Double / King Bed",
    description: "Executive air-conditioned rooms (109, 110, 111) with geyser, tea and coffee, bath kit, and complimentary driver / staff accommodation.",
    amenities: [
      "Rooms: 109, 110, 111 (1st Floor)",
      "Air Conditioning (AC)",
      "Hot Water Geyser in Bathroom",
      "King / Double Bed with Spring Mattress",
      "32-inch LED TV with HD Channels",
      "Free High-Speed Wi-Fi",
      "24/7 Generator Power Backup",
      "Room Dining & Tea/Coffee Service",
      "Clean Towels & Toiletries",
      "Complimentary Tea & Coffee",
      "Free Bath Kit",
      "Complimentary Driver / Staff Room",
      "Free Parking",
      "In-Room Food Service"
    ],
    total_rooms: 3
  },
  {
    id: "room-standard-double-ac",
    slug: "standard-double-ac-room",
    title: "Standard Double Bed AC",
    type: "Comfort Double",
    price: 1499,
    image: "/room-deluxe.jpg",
    guests: "2-3 Guests",
    size: "220 sq ft",
    bed: "Double Bed",
    description: "Comfortable air-conditioned double rooms (Rooms 101, 113, 204, 208) offering cooling, cozy double bed, geyser, and attached clean bathroom.",
    amenities: [
      "Rooms: 101, 113 (1st Floor) & 204, 208 (2nd Floor)",
      "Cooling Split / Window AC",
      "Hot Water Geyser",
      "Cozy Double Bed",
      "Attached Private Bathroom",
      "LED TV with Cable Channels",
      "Complimentary Wi-Fi Access",
      "24/7 Generator Power Backup",
      "Prompt Room Service",
      "Complimentary Driver / Staff Room",
      "Free Parking",
      "In-Room Food Service"
    ],
    total_rooms: 4
  },
  {
    id: "room-standard-single-ac",
    slug: "standard-single-ac-room",
    title: "Standard Single Bed AC",
    type: "Solo Business AC",
    price: 1199,
    image: "/room-deluxe.jpg",
    guests: "2-3 Guests",
    size: "160 sq ft",
    bed: "Single Bed",
    description: "Air-conditioned single-bed rooms with geyser, room service, and complimentary driver / staff accommodation (Rooms 103, 115, 207).",
    amenities: [
      "Rooms: 103, 115 (1st Floor) & 207 (2nd Floor)",
      "Air Conditioning (AC)",
      "Hot Water Geyser",
      "Single Comfortable Bed",
      "Attached Private Bathroom",
      "Free High-Speed Wi-Fi",
      "LED Television",
      "24/7 Power Backup",
      "Room Service",
      "Complimentary Driver / Staff Room",
      "Free Parking",
      "In-Room Food Service"
    ],
    total_rooms: 3
  },
  {
    id: "room-double-bed-non-ac",
    slug: "double-bed-non-ac-cooler",
    title: "Double Bed Non-AC (Cooler)",
    type: "Budget Double",
    price: 999,
    image: "/room-deluxe.jpg",
    guests: "2-3 Guests",
    size: "200 sq ft",
    bed: "Double Bed",
    description: "Budget-friendly non-AC double rooms fitted with high-speed air coolers (Rooms 102, 104, 108, 205, 210). Clean, well-ventilated, and affordable.",
    amenities: [
      "Rooms: 102, 104, 108 (1st Floor) & 205, 210 (2nd Floor)",
      "High-Speed Desert Air Cooler",
      "Double Bed with Clean Linens",
      "Attached Clean Bathroom",
      "Free Wi-Fi Connection",
      "24/7 Generator Power Backup",
      "In-Room Dining Available",
      "Free Parking"
    ],
    total_rooms: 5
  },
  {
    id: "room-single-bed-non-ac",
    slug: "single-bed-non-ac-cooler",
    title: "Single Bed Non-AC (Cooler)",
    type: "Economy Single",
    price: 599,
    image: "/room-deluxe.jpg",
    guests: "2-3 Guests",
    size: "140 sq ft",
    bed: "Single Bed",
    description: "Economy single bed room with air cooler (Rooms 105, 106, 107, 203, 209). Best economical stay at Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101.",
    amenities: [
      "Rooms: 105, 106, 107 (1st Floor) & 203, 209 (2nd Floor)",
      "Personal Air Cooler",
      "Single Bed with Fresh Bedding",
      "Attached Bathroom",
      "Free Wi-Fi Access",
      "24/7 Generator Power Backup",
      "Free Parking",
      "In-Room Food Service"
    ],
    total_rooms: 5
  },
  {
    id: "room-group-hall-room",
    slug: "group-hall-family-dormitory",
    title: "Meeting Hall (20 Person)",
    type: "Group Stay / Barat",
    price: 3499,
    image: "/room-executive-suite.jpg",
    guests: "15-20 Guests",
    size: "650 sq ft",
    bed: "Hall Bedding + Attached Room",
    description: "Spacious Hall + Room combo on the 2nd Floor (Rooms 201 & 202). Accommodates up to 20 persons comfortably. Ideal for barat, wedding groups, tourist groups, and large family pilgrimages.",
    amenities: [
      "Units: 201 & 202 on 2nd Floor",
      "Capacity for up to 20 Guests",
      "Attached Private Room with Double Bed",
      "Spacious Hall with Clean Mattresses & Bedding",
      "Multiple Washrooms Access",
      "High-Speed Wi-Fi",
      "24/7 Power Generator Backup",
      "Free Parking",
      "In-Room Food Service",
      "Dedicated Group Room Service Support",
      "Luggage Storage Space"
    ],
    total_rooms: 1
  },
  {
    id: "room-driver-staff",
    slug: "driver-staff-room",
    title: "Driver / Staff Room",
    type: "Economy Staff",
    price: 400,
    image: "/room-deluxe.jpg",
    guests: "2 Guests",
    size: "150 sq ft",
    bed: "Double Bed / Twin Beds",
    description: "Dedicated affordable stay for personal drivers, staff, or assistants travelling with guests (Room 206).",
    amenities: [
      "Room: 206 (2nd Floor)",
      "Double Bed / Twin Bedding",
      "Air Cooler & Fan",
      "Clean Bathroom Facility",
      "Secure Parking Access",
      "24/7 Power Backup"
    ],
    total_rooms: 1
  },
  {
    id: "room-banquet-marriage-hall",
    slug: "rooftop-banquet-marriage-hall",
    title: "Rooftop Banquet & Marriage Hall",
    type: "Event & Celebration Hall",
    price: 15000,
    image: "/restaurant.jpg",
    guests: "50-250 Guests",
    size: "2500 sq ft",
    bed: "Event Setup / Seating",
    description: "Grand Upper-floor hall for Birthday Parties, Wedding Receptions, Marriage Functions, Ring Ceremonies, and Conferences with catering support.",
    amenities: [
      "Upper Floor (Rooftop Event Venue)",
      "Capacity for 50 to 250+ Guests",
      "Dedicated Stage & Bespoke Lighting Setup",
      "Sound & Music System Support",
      "In-House Catering & Kitchen Setup Support",
      "Air-Cooled / Ventilated Event Space",
      "24/7 Power Generator Support",
      "Dedicated Event Coordinator & Cleaning Team"
    ],
    total_rooms: 1
  }
];

async function updateRealRooms() {
  console.log("Connecting to Database...");
  await client.connect();

  console.log("Cleaning up old demo rooms and sync with real data...");
  
  // Update or insert each real room
  for (const r of realRooms) {
    await client.query(`
      INSERT INTO rooms (id, slug, title, type, price, image, guests, size, bed, description, amenities, total_rooms)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      ON CONFLICT (id) DO UPDATE SET
        slug = EXCLUDED.slug,
        title = EXCLUDED.title,
        type = EXCLUDED.type,
        price = EXCLUDED.price,
        image = EXCLUDED.image,
        guests = EXCLUDED.guests,
        size = EXCLUDED.size,
        bed = EXCLUDED.bed,
        description = EXCLUDED.description,
        amenities = EXCLUDED.amenities,
        total_rooms = EXCLUDED.total_rooms;
    `, [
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
      r.total_rooms
    ]);
  }

  // Delete demo rooms that are not in realRooms list
  const realIds = realRooms.map(r => r.id);
  const deleteResult = await client.query(`
    DELETE FROM rooms WHERE id NOT IN (${realIds.map((_, i) => `$${i + 1}`).join(", ")})
  `, realIds);

  console.log(`Removed ${deleteResult.rowCount} old demo room records.`);
  console.log(`Successfully synced ${realRooms.length} real hotel rooms & event units into Supabase!`);

  await client.end();
}

updateRealRooms().catch(err => {
  console.error("Migration error:", err);
  process.exit(1);
});
