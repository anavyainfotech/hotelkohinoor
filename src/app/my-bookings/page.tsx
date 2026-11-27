import type { Metadata } from "next";
import MyBookingsClient from "./my-bookings-client";

export const metadata: Metadata = {
  title: "My Bookings & Reservations | Hotel Kohinoor Bhabua",
  description:
    "View your stay reservations, print booking vouchers and check live confirmation status at Hotel Kohinoor, Patel Chowk, Bhabua.",
};

export default function MyBookingsPage() {
  return <MyBookingsClient />;
}
