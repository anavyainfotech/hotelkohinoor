import type { Metadata } from "next";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { isContactOnlyRoom } from "@/lib/room-pricing";
import BookingClient from "./booking-client";

export const metadata: Metadata = {
  alternates: { canonical: "/book" },
  title: "Book a Hotel Room in Bhabua | Kohinoor",
  description:
    "Check room availability and book your stay at Hotel Kohinoor in Bhabua, Kaimur. Pay at the hotel and receive booking confirmation online.",
};

export default async function BookingPage() {
  await connection();
  const rooms = await db.getRooms().catch((error: unknown) => {
    console.error("Could not load initial booking rooms:", error);
    return [];
  });
  const initialRooms = rooms.filter(
    (room) => room.id !== "room-driver-staff" && !isContactOnlyRoom(room.id),
  );
  return <BookingClient initialRooms={initialRooms} />;
}
