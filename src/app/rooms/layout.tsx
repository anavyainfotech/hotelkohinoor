import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Hotel Rooms in Bhabua | Hotel Kohinoor",
  description:
    "Compare AC and non-AC hotel rooms in Bhabua at Hotel Kohinoor. Check room details, amenities and online booking options.",
};

export default function RoomsLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
