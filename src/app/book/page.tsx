import type { Metadata } from "next";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { normalizeRoom } from "@/lib/room-pricing";
import BookingClient from "./booking-client";

export const metadata: Metadata = {
  alternates: { canonical: "/book" },
  title: "Book a Hotel Room in Bhabua | Kohinoor",
  description:
    "Check room availability and book your stay at Hotel Kohinoor in Bhabua, Kaimur. Pay at the hotel and receive booking confirmation online.",
};

export default async function BookingPage() {
  await connection();
  const initialRooms = (await db.getRooms())
    .filter((room) => !["room-driver-staff", "room-group-hall-room", "room-banquet-marriage-hall"].includes(room.id))
    .map(normalizeRoom);
  return <BookingClient initialRooms={initialRooms} />;
}
