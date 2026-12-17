import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  alternates: { canonical: "/rooms" },
  title: "AC & Budget Hotel Rooms in Bhabua | Hotel Kohinoor",
  keywords: ["AC rooms in Bhabua", "budget hotel in Bhabua", "room booking in Bhabua"],
  description:
    "Compare single and double AC rooms and budget cooler rooms at Hotel Kohinoor in Bhabua. Check nightly rates and availability before booking directly.",
};

export default function RoomsLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
