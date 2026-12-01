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

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});
const migrationPath = path.resolve(
  __dirname,
  "../prisma/migrations/20260420_add_assigned_room_numbers/migration.sql"
);

async function runMigration() {
  await client.connect();
  let transactionOpen = false;
  try {
    await client.query("BEGIN");
    transactionOpen = true;
    await client.query(fs.readFileSync(migrationPath, "utf8"));
    await client.query("COMMIT");
    transactionOpen = false;

    const result = await client.query(
      `SELECT 1
       FROM information_schema.columns
       WHERE table_schema = current_schema()
         AND table_name = 'bookings'
         AND column_name = 'assigned_room_numbers'`
    );
    if (result.rowCount !== 1) {
      throw new Error("Migration did not create bookings.assigned_room_numbers");
    }

    console.log("Assigned-room migration completed and verified.");
  } catch (error) {
    if (transactionOpen) await client.query("ROLLBACK");
    throw error;
  } finally {
    await client.end();
  }
}

runMigration().catch((error) => {
  console.error("Assigned-room migration failed:", error.message);
  process.exitCode = 1;
});
