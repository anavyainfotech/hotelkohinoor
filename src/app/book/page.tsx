import type { Metadata } from "next";
import { db } from "@/lib/db";
import BookingClient from "./booking-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Online Room Booking in Bhabua | Hotel Kohinoor",
  description:
    "Check availability and book rooms online at Hotel Kohinoor, Bhabua. Pay at hotel, instant confirmation, free cancellation & best rates guaranteed.",
};

export default async function BookingPage() {
  const initialRooms = await db.getRooms();
  return <BookingClient initialRooms={initialRooms} />;
}
