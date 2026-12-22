import type { Metadata } from "next";
import type { ReactNode } from "react";

const title = "Hotel Rooms in Bhabua | AC Rooms & Prices - Hotel Kohinoor";
const description = "Explore hotel rooms in Bhabua, Bihar. Compare room types, current prices and verified amenities at Hotel Kohinoor and check availability directly.";

export const metadata: Metadata = {
  alternates: { canonical: "/rooms" },
  title,
  description,
  openGraph: { title, description, url: "/rooms", type: "website", locale: "en_IN" },
};

export default function RoomsLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
