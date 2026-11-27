import type { Metadata } from "next";
import MyBookingsClient from "./my-bookings-client";

export const metadata: Metadata = {
  title: "My Bookings & Reservations | Hotel Kohinoor Bhabua",
  description:
    "View your stay reservations, print booking vouchers and check live confirmation status at Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101.",
};

export default function MyBookingsPage() {
  return <MyBookingsClient />;
}
