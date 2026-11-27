import type { Metadata } from "next";
import ContactClient from "./contact-client";

export const metadata: Metadata = {
  title: "Contact Hotel Kohinoor Bhabua | Phone & Location",
  description:
    "Contact Hotel Kohinoor at Patel Chowk, Bhabua, Kaimur. Call 06189-223608 or +91 77396 50099 for room bookings, directions & 24/7 guest support.",
};

export default function ContactPage() {
  return <ContactClient />;
}
