import type { Metadata } from "next";
import ContactClient from "./contact-client";

export const metadata: Metadata = {
  title: "Contact Hotel Kohinoor Bhabua | Phone & Directions",
  description:
    "Call Hotel Kohinoor at 06189-223608 or +91 77396 50099 for room bookings, directions and guest support in Bhabua, Kaimur.",
};

export default function ContactPage() {
  return <ContactClient />;
}
