import nextEnv from "@next/env";
import pg from "pg";

nextEnv.loadEnvConfig(process.cwd(), process.env.NODE_ENV !== "production");
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  connectionTimeoutMillis: 5_000,
});

try {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS guest_password_reset_codes (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      email TEXT NOT NULL,
      challenge UUID NOT NULL UNIQUE,
      digest TEXT NOT NULL,
      reset_digest TEXT,
      attempts INTEGER NOT NULL DEFAULT 0,
      expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '10 minutes'),
      sent_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      window_start TIMESTAMPTZ NOT NULL DEFAULT now(),
      sends INTEGER NOT NULL DEFAULT 1
    )
  `);
  console.log("Guest password reset table is ready.");
} finally {
  await pool.end();
}
