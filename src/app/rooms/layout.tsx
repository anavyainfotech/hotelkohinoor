import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  alternates: { canonical: "/rooms" },
  title: "AC & Budget Hotel Rooms in Bhabua | Hotel Kohinoor",
  description:
    "Compare AC and cooler rooms at Hotel Kohinoor, Bhabua. Explore room features, amenities and current booking options.",
};

export default function RoomsLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
