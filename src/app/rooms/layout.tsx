import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  alternates: { canonical: "/rooms" },
  title: "AC Rooms in Bhabua & Budget Stays | Hotel Kohinoor",
  keywords: ["AC rooms in Bhabua", "budget hotel in Bhabua", "room booking in Bhabua"],
  description:
    "Compare AC rooms and budget cooler rooms at Hotel Kohinoor in Bhabua. Check room features, rates and availability before booking.",
};

export default function RoomsLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
