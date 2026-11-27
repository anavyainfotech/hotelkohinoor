"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Building, CheckCircle2, ArrowLeft, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { Skeleton } from "@/components/skeleton";

type PendingBooking = {
  roomId: string;
  roomTitle: string;
  roomImage: string;
  roomPrice: number;
  checkIn: string;
  checkOut: string;
  nights: number;
  roomsCount: number;
  adults: number;
  children: number;
  preferredRoomNumber?: string;
};

export default function PaymentClient() {
  const router = useRouter();
  const { data: session } = useSession();
  const [pendingBooking, setPendingBooking] = React.useState<PendingBooking | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [guestName, setGuestName] = React.useState("");
  const [guestPhone, setGuestPhone] = React.useState("");
  const [guestEmail, setGuestEmail] = React.useState("");
  const [specialRequest, setSpecialRequest] = React.useState("");
  const idempotencyKey = React.useRef("");

  React.useEffect(() => {
    const stored = sessionStorage.getItem("kohinoor_pending_booking");
    if (!stored) {
      router.replace("/book");
      return;
    }
    setPendingBooking(JSON.parse(stored));
  }, [router]);

  React.useEffect(() => {
    if (!idempotencyKey.current) {
      idempotencyKey.current =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `bkg_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    }
  }, []);

  React.useEffect(() => {
    if (!session?.user) return;
    if (session.user.name) setGuestName(session.user.name);
    if (session.user.email) setGuestEmail(session.user.email);
    const phone = (session.user as any).phone;
    if (phone) setGuestPhone(phone);
  }, [session]);

  if (!pendingBooking) {
    return (
      <div className="min-h-screen bg-white dark:bg-neutral-950 px-4 sm:px-6 lg:px-8 py-10 max-w-4xl mx-auto space-y-6">
        <Skeleton className="h-9 w-56" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 space-y-4">
            <Skeleton className="h-48 w-full rounded-xl" />
            <Skeleton className="h-32 w-full rounded-xl" />
          </div>
          <div className="md:col-span-5">
            <Skeleton className="h-72 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  const roomTotal = pendingBooking.roomPrice * pendingBooking.nights * pendingBooking.roomsCount;
  const taxes = Math.round(roomTotal * 0.12);
  const grandTotal = roomTotal + taxes;

  const confirmBooking = async () => {
    if (!session?.user) {
      toast.error("Please sign in to confirm your booking");
      return;
    }
    if (guestName.trim().length < 2) {
      toast.error("Please enter the guest full name");
      return;
    }
    if (!/^\d{10}$/.test(guestPhone)) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setSubmitting(true);
    try {
      const fullSpecialRequest = pendingBooking.preferredRoomNumber
        ? `[Preferred: ${pendingBooking.preferredRoomNumber}] ${specialRequest || ""}`.trim()
        : specialRequest || undefined;
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...pendingBooking,
          guestName: guestName.trim(),
          guestPhone,
          guestEmail: guestEmail.trim(),
          specialRequest: fullSpecialRequest,
          paymentMethod: "AT_HOTEL",
          idempotencyKey: idempotencyKey.current,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Could not confirm booking");
        return;
      }

      sessionStorage.removeItem("kohinoor_pending_booking");
      toast.success(`Booking Confirmed! Reference: ${data.booking.bookingNumber}`);
      router.push("/my-bookings");
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar logoOnlyOnDesktop />
      <main className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <Link href="/book" className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 hover:text-black mb-6">
          <ArrowLeft size={14} />
          Back to booking details
        </Link>

        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-500 font-semibold">Final Step</p>
          <h1 className="text-2xl sm:text-4xl font-semibold mt-2">Payment & Confirmation</h1>
          <p className="text-sm text-neutral-600 mt-2">Review the reservation and confirm how you will pay.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-8 bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-4">Guest Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter guest full name"
                  className="w-full text-sm py-2.5 px-3 bg-neutral-50 border border-neutral-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="10-digit mobile number"
                  className="w-full text-sm py-2.5 px-3 bg-neutral-50 border border-neutral-200 rounded-xl"
                />
              </div>
            </div>
            <div className="mb-5">
              <label className="block text-xs font-medium text-neutral-700 mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="For booking confirmation"
                className="w-full text-sm py-2.5 px-3 bg-neutral-50 border border-neutral-200 rounded-xl"
              />
            </div>
            <div className="mb-6">
              <label className="block text-xs font-medium text-neutral-700 mb-1">Special Request (Optional)</label>
              <textarea
                rows={3}
                value={specialRequest}
                onChange={(e) => setSpecialRequest(e.target.value)}
                placeholder="Early check-in, extra mattress, ground floor preference..."
                className="w-full text-sm py-2.5 px-3 bg-neutral-50 border border-neutral-200 rounded-xl resize-none"
              />
            </div>

            <h2 className="text-sm font-semibold uppercase tracking-wider mb-4">Payment Method</h2>
            <div className="p-4 rounded-xl border-2 border-black bg-neutral-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Building size={20} />
                <div>
                  <div className="text-sm font-semibold">Pay at Hotel</div>
                  <div className="text-xs text-neutral-300">Pay by Cash / UPI on arrival</div>
                </div>
              </div>
              <CheckCircle2 size={18} className="text-emerald-400" />
            </div>

            <div className="mt-5 p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex gap-3">
              <ShieldCheck size={18} className="shrink-0 text-emerald-700" />
              <p className="text-xs text-neutral-600 leading-relaxed">
                No online payment is collected on this website. Your room is confirmed only after final confirmation on this step.
              </p>
            </div>
          </section>

          <aside className="lg:col-span-4 bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 h-fit lg:sticky lg:top-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider pb-3 border-b border-neutral-100">Reservation Summary</h2>
            <div className="flex gap-3 items-center py-4">
              <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-neutral-100 shrink-0">
                <Image src={pendingBooking.roomImage || "/room-deluxe.jpg"} alt={pendingBooking.roomTitle} fill className="object-cover" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">{pendingBooking.roomTitle}</h3>
                <p className="text-xs text-neutral-500 mt-1">{pendingBooking.roomsCount} room(s) • {pendingBooking.nights} night(s)</p>
              </div>
            </div>

            <div className="space-y-2 text-xs border-t border-neutral-100 pt-4">
              <div className="flex justify-between"><span>Check-in</span><span className="font-medium">{pendingBooking.checkIn}</span></div>
              <div className="flex justify-between"><span>Check-out</span><span className="font-medium">{pendingBooking.checkOut}</span></div>
              <div className="flex justify-between">
                <span>Guests</span>
                <span className="font-medium">
                  {pendingBooking.adults} {pendingBooking.adults === 1 ? "Adult" : "Adults"}, {pendingBooking.children} {pendingBooking.children === 1 ? "Child" : "Children"}
                </span>
              </div>
              <div className="flex justify-between pt-2"><span>Room fare</span><span>₹{roomTotal}</span></div>
              <div className="flex justify-between"><span>Taxes & GST</span><span>₹{taxes}</span></div>
              <div className="flex justify-between pt-3 border-t border-neutral-200 text-sm font-bold">
                <span>Total Payable at Hotel</span>
                <span className="text-lg">₹{grandTotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={confirmBooking}
              disabled={submitting}
              className="mt-5 w-full py-3 rounded-xl bg-black text-white text-xs font-semibold uppercase tracking-wider disabled:opacity-50"
            >
              {submitting ? "Confirming Booking..." : "Confirm Booking"}
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
}
