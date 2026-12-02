import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import nextEnv from "@next/env";
import pg from "pg";

const { loadEnvConfig } = nextEnv;
const { Pool } = pg;

async function main() {
  loadEnvConfig(process.cwd());

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const connectionString = process.env.DATABASE_URL;
  const password = process.env.ADMIN_PASSWORD;

  if (!connectionString) throw new Error("DATABASE_URL is required.");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Set a valid ADMIN_EMAIL.");
  }
  if (!password || password.length < 16) {
    throw new Error("Set ADMIN_PASSWORD to a private password with at least 16 characters.");
  }
  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
    max: 1,
  });

  try {
    const existing = await pool.query(
      "SELECT id FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1",
      [email]
    );

    if (existing.rows.length > 0) {
      const hashedPassword = await bcrypt.hash(password, 12);
      await pool.query(
        "UPDATE users SET role = 'ADMIN', password = $2 WHERE id = $1",
        [existing.rows[0].id, hashedPassword]
      );
      console.log("Existing account granted admin access and its password was updated.");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    await pool.query(
      `INSERT INTO users (id, name, email, phone, password, role, created_at)
       VALUES ($1, $2, $3, NULL, $4, 'ADMIN', NOW())`,
      [`usr_${randomUUID()}`, "Hotel Kohinoor Admin", email, hashedPassword]
    );
    console.log("Admin account created. Sign in with the configured email and password.");
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error("Admin setup failed:", error instanceof Error ? error.message : "Unknown error");
  process.exitCode = 1;
});
