ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS assigned_room_numbers JSONB NOT NULL DEFAULT '[]'::jsonb;
