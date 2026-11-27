import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ROOMS_DATA } from "@/data/rooms-data";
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
  if (!room) return { title: "Room Not Found | Hotel Kohinoor" };

  return {
    title: `${room.title} in Bhabua | Hotel Kohinoor`,
    description: `Book ${room.title} at Hotel Kohinoor, Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101. Starting ₹${room.price}/night. Includes Wi-Fi, 24/7 power backup, and pristine attached bath.`,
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
