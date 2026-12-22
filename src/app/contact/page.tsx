import type { Metadata } from "next";
import ContactClient from "./contact-client";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Hotel Kohinoor Bhabua | Location & Directions",
  description:
    "Find Hotel Kohinoor at Jai Prakash Chowk on Chainpur Road, Bhabua. Call the front desk for room enquiries, local directions or help planning your stay.",
};

export default function ContactPage() {
  return <ContactClient />;
}
