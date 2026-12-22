"use client";

import { trackEvent } from "@/lib/analytics";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Building, ArrowLeft, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { Skeleton } from "@/components/skeleton";
import { UpiPaymentQr } from "@/components/upi-payment-qr";
import { calculateRoomPrice } from "@/lib/room-pricing";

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
};

type ConfirmedBooking = {
  bookingNumber: string;
  grandTotal: number;
  paymentMethod: "AT_HOTEL" | "UPI";
};

const pendingBookingKey = "kohinoor_pending_booking";

function subscribeToPendingBooking(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function readPendingBooking() {
  return sessionStorage.getItem(pendingBookingKey);
}

function readPendingBookingOnServer() {
  return undefined;
}

export default function PaymentClient() {
  const router = useRouter();
  const { data: session } = useSession();
  const storedBooking = React.useSyncExternalStore(subscribeToPendingBooking, readPendingBooking, readPendingBookingOnServer);
  const [updatedBooking, setUpdatedBooking] = React.useState<PendingBooking | null>(null);
  const pendingBooking = React.useMemo(() => {
    if (updatedBooking) return updatedBooking;
    try {
      return storedBooking ? JSON.parse(storedBooking) as PendingBooking : null;
    } catch {
      return null;
    }
  }, [storedBooking, updatedBooking]);
  const [submitting, setSubmitting] = React.useState(false);
  const [enteredName, setGuestName] = React.useState<string>();
  const [enteredPhone, setGuestPhone] = React.useState<string>();
  const [guestEmail, setGuestEmail] = React.useState("");
  const [specialRequest, setSpecialRequest] = React.useState("");
  const [paymentMethod, setPaymentMethod] = React.useState<"AT_HOTEL" | "UPI">("AT_HOTEL");
  const [confirmedBooking, setConfirmedBooking] = React.useState<ConfirmedBooking | null>(null);
  const [upiModalOpen, setUpiModalOpen] = React.useState(false);
  const idempotencyKey = React.useRef("");
  const guestName = enteredName ?? session?.user?.name ?? "";
  const guestPhone = enteredPhone ?? (session?.user as { phone?: string } | undefined)?.phone ?? "";

  React.useEffect(() => {
    if (storedBooking !== undefined && !pendingBooking && !confirmedBooking) router.replace("/book");
  }, [storedBooking, pendingBooking, confirmedBooking, router]);

  React.useEffect(() => {
    if (!idempotencyKey.current) {
      idempotencyKey.current =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `bkg_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    }
  }, []);

  React.useEffect(() => {
    if (!upiModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setUpiModalOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [upiModalOpen]);

  if (confirmedBooking?.paymentMethod === "AT_HOTEL") {
    return (
      <div className="min-h-screen bg-white text-neutral-900 font-poppins">
        <Navbar logoOnlyOnDesktop />
        <main className="mx-auto max-w-xl px-4 py-8 sm:px-6 sm:py-12">
          <section className="rounded-2xl border border-neutral-200 p-5 sm:p-8">
            <div className="text-center">
              <h1 className="text-xl font-semibold sm:text-2xl">Booking confirmed</h1>
              <p className="mt-2 text-sm text-neutral-600">
                Payment can be made at the hotel on arrival. Keep this reference for check-in.
              </p>
            </div>
            <dl className="mt-6 space-y-3 rounded-xl bg-neutral-50 p-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-neutral-600">Booking reference</dt>
                <dd className="font-semibold text-neutral-900">{confirmedBooking.bookingNumber}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-neutral-200 pt-3">
                <dt className="text-neutral-600">Payable at hotel</dt>
                <dd className="font-semibold text-neutral-900">₹{confirmedBooking.grandTotal.toLocaleString("en-IN")}</dd>
              </div>
            </dl>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link
                href="/my-bookings"
                className="rounded-xl bg-black px-4 py-3 text-center text-sm font-semibold text-white hover:bg-neutral-800"
              >
                View booking voucher
              </Link>
              <Link
                href="/"
                className="rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800 hover:bg-neutral-50"
              >
                Back to home
              </Link>
            </div>
          </section>
        </main>
      </div>
    );
  }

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

  const pricing = calculateRoomPrice(
    pendingBooking.roomId,
    pendingBooking.roomPrice,
    pendingBooking.nights,
    pendingBooking.roomsCount,
    pendingBooking.adults + pendingBooking.children
  );
  const { roomTotal, additionalGuestTotal, taxes, grandTotal } = pricing;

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
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...pendingBooking,
          guestName: guestName.trim(),
          guestPhone,
          guestEmail: guestEmail.trim(),
          specialRequest: specialRequest || undefined,
          paymentMethod,
          idempotencyKey: idempotencyKey.current,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409 && Number.isInteger(data.roomPrice) && data.roomPrice >= 0) {
          const refreshedBooking = { ...pendingBooking, roomPrice: data.roomPrice };
          setUpdatedBooking(refreshedBooking);
          sessionStorage.setItem(pendingBookingKey, JSON.stringify(refreshedBooking));
        }
        toast.error(data.error || "Could not confirm booking");
        return;
      }

      setUpdatedBooking(pendingBooking);
      sessionStorage.removeItem(pendingBookingKey);
      setConfirmedBooking(data.booking);
      if (response.status === 201) trackEvent("booking_confirmed", pendingBooking.roomId);
      setUpiModalOpen(paymentMethod === "UPI");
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
              <label className="block text-xs font-medium text-neutral-700 mb-1">Guest Email Address *</label>
              <input
                type="email"
                required
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="Enter your email address"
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
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={`p-4 rounded-xl border-2 cursor-pointer flex items-center justify-between gap-3 ${paymentMethod === "AT_HOTEL" ? "border-black bg-neutral-900 text-white" : "border-neutral-200 text-neutral-700"}`}>
                <span className="flex items-center gap-3">
                  <Building size={20} />
                  <span>
                    <span className="block text-sm font-semibold">Pay at Hotel</span>
                    <span className={`block text-xs ${paymentMethod === "AT_HOTEL" ? "text-neutral-300" : "text-neutral-500"}`}>Cash / UPI on arrival</span>
                  </span>
                </span>
                <input type="radio" name="paymentMethod" value="AT_HOTEL" checked={paymentMethod === "AT_HOTEL"} onChange={() => setPaymentMethod("AT_HOTEL")} disabled={Boolean(confirmedBooking)} />
              </label>
              <label className={`p-4 rounded-xl border-2 cursor-pointer flex items-center justify-between gap-3 ${paymentMethod === "UPI" ? "border-black bg-neutral-900 text-white" : "border-neutral-200 text-neutral-700"}`}>
                <span>
                  <span className="block text-sm font-semibold">Pay now by UPI</span>
                  <span className={`block text-xs ${paymentMethod === "UPI" ? "text-neutral-300" : "text-neutral-500"}`}>Scan a booking-specific QR</span>
                </span>
                <input type="radio" name="paymentMethod" value="UPI" checked={paymentMethod === "UPI"} onChange={() => setPaymentMethod("UPI")} disabled={Boolean(confirmedBooking)} />
              </label>
            </div>

            <div className="mt-5 p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex gap-3">
              <ShieldCheck size={18} className="shrink-0 text-emerald-700" />
              <p className="text-xs text-neutral-600 leading-relaxed">
                {paymentMethod === "UPI"
                  ? "UPI payments are not verified automatically. Your booking stays payment-pending until hotel staff confirms receipt."
                  : "No online payment is collected with this option. Your room is confirmed after you submit this step."}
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
              {additionalGuestTotal > 0 && (
                <div className="flex justify-between"><span>Extra guest</span><span>₹{additionalGuestTotal}</span></div>
              )}
              <div className="flex justify-between"><span>{taxes > 0 ? "GST (5%)" : "GST"}</span><span>₹{taxes}</span></div>
              <div className="flex justify-between pt-3 border-t border-neutral-200 text-sm font-bold">
                <span>{paymentMethod === "UPI" ? "Total Payable by UPI" : "Total Payable at Hotel"}</span>
                <span className="text-lg">₹{grandTotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={confirmedBooking ? () => setUpiModalOpen(true) : confirmBooking}
              disabled={submitting}
              className="mt-5 w-full py-3 rounded-xl bg-black text-white text-xs font-semibold uppercase tracking-wider disabled:opacity-50"
            >
              {submitting ? "Confirming Booking..." : confirmedBooking ? "Open payment QR" : "Confirm Booking"}
            </button>
          </aside>
        </div>
      </main>
      {confirmedBooking?.paymentMethod === "UPI" && upiModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="upi-payment-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setUpiModalOpen(false);
          }}
        >
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 id="upi-payment-title" className="text-base font-semibold sm:text-lg">Scan to pay by UPI</h2>
              <button
                type="button"
                onClick={() => setUpiModalOpen(false)}
                className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
                aria-label="Close payment QR"
              >
                <X size={18} />
              </button>
            </div>
            <UpiPaymentQr
              amount={confirmedBooking.grandTotal}
              bookingNumber={confirmedBooking.bookingNumber}
            />
          </div>
        </div>
      )}
    </div>
  );
}
