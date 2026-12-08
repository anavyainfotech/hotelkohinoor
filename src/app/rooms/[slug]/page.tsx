import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ROOMS_DATA } from "@/data/rooms-data";
import { isContactOnlyRoom } from "@/lib/room-pricing";
import { AmenityIcon } from "@/components/amenity-icon";
import {
  Users,
  Maximize2,
  Wind,
  ShieldCheck,
  CalendarCheck,
  Phone,
  ArrowLeft,
  Building,
  KeyRound,
  CheckCircle2,
  Star,
  MapPin,
} from "lucide-react";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return ROOMS_DATA.map((room) => ({
    slug: room.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = ROOMS_DATA.find((r) => r.slug === slug);
  if (!room) {
    return {
      title: "Room Not Found | Hotel Kohinoor",
      description: "Browse hotel rooms and booking options at Hotel Kohinoor in Bhabua, Kaimur.",
    };
  }

  return {
    title: `${room.title} in Bhabua | Hotel Kohinoor`,
    alternates: { canonical: `/rooms/${room.slug}` },
    description: isContactOnlyRoom(room.slug)
      ? `Enquire about ${room.title} availability and arrangements at Hotel Kohinoor in Bhabua, Kaimur.`
      : `Book ${room.title} in Bhabua at Hotel Kohinoor. Starting ₹${room.price}/night. Check room details, amenities and availability.`,
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = ROOMS_DATA.find((r) => r.slug === slug);

  if (!room) {
    notFound();
  }

  return <RoomDetailClient room={room} />;
}

// Client component for image switching & interactivity
import RoomDetailClient from "./room-detail-client";
