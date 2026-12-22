import type { Metadata } from "next";
import MyBookingsClient from "./my-bookings-client";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "My Hotel Bookings | Hotel Kohinoor",
  description:
    "View your Hotel Kohinoor reservations, booking vouchers and confirmation details for your stay in Bhabua.",
};

export default function MyBookingsPage() {
  return <MyBookingsClient />;
}
