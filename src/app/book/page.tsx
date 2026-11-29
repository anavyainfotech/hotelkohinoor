import type { Metadata } from "next";
import { connection } from "next/server";
import { db } from "@/lib/db";
import BookingClient from "./booking-client";

export const metadata: Metadata = {
  title: "Online Room Booking in Bhabua | Hotel Kohinoor",
  description:
    "Check availability and book rooms online at Hotel Kohinoor, Bhabua. Pay at hotel, instant confirmation, free cancellation & best rates guaranteed.",
};

export default async function BookingPage() {
  await connection();
  const initialRooms = await db.getRooms();
  return <BookingClient initialRooms={initialRooms} />;
}
