"use client";

import { useHotelSettings } from "@/lib/use-hotel-settings";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import type { Session } from "next-auth";
import {
  LogOut,
  MapPin,
  Phone,
  ArrowRight,
  Download,
  RefreshCw,
  Printer,
  X,
  Building,
} from "lucide-react";
import { toast } from "sonner";
import { UpiPaymentQr } from "@/components/upi-payment-qr";

interface Booking {
  id: string;
  userId: string;
  bookingNumber: string;
  roomId: string;
  roomTitle: string;
  roomImage: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  roomsCount: number;
  assignedRoomNumbers: string[];
  adults: number;
  children: number;
  roomPrice: number;
  totalAmount: number;
  taxes: number;
  grandTotal: number;
  status: "CONFIRMED" | "CANCELLED" | "COMPLETED";
  paymentMethod: "AT_HOTEL" | "ONLINE" | "UPI";
  paymentStatus: "PENDING" | "PAID";
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  specialRequest?: string;
  createdAt: string;
}

function formatDisplayDate(dateStr: string) {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function canCancelOnline(checkIn: string) {
  const checkInAtNoon = Date.parse(`${checkIn.slice(0, 10)}T12:00:00+05:30`);
  return Number.isFinite(checkInAtNoon) && checkInAtNoon > Date.now() + 24 * 60 * 60 * 1000;
}

export default function MyBookingsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const user = session?.user as (Session["user"] & { id?: unknown; phone?: string }) | undefined;
  const userId = status === "authenticated" && typeof user?.id === "string" && user.id.trim()
    ? user.id
    : undefined;

  React.useEffect(() => {
    if (status === "unauthenticated" || (status === "authenticated" && !userId)) {
      router.replace("/login");
    }
  }, [status, router, userId]);

  return <AccountBookings key={userId} userId={userId} user={userId ? user : undefined} />;
}

function AccountBookings({ userId, user }: {
  userId?: string;
  user?: Session["user"] & { phone?: string };
}) {
  const { mobile, landline } = useHotelSettings();
  const mobileHref = "tel:" + mobile.replace(/[^\d+]/g, "");
  const [bookings, setBookings] = React.useState<Booking[]>([]);
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [cancellingId, setCancellingId] = React.useState<string | null>(null);
  const [activeTab, setActiveTab] = React.useState<"ALL" | "UPCOMING" | "CANCELLED">("ALL");
  const [voucherBooking, setVoucherBooking] = React.useState<Booking | null>(null);

  const fetchBookings = React.useCallback(async (silent = false) => {
    if (!userId) return;

    try {
      if (!silent) setIsRefreshing(true);
      const res = await fetch("/api/bookings", { cache: "no-store" });
      if (!res.ok) throw new Error("Could not load bookings");

      const data: { bookings?: Booking[] } = await res.json();
      if (!Array.isArray(data.bookings) || data.bookings.some((booking) => booking.userId !== userId)) {
        throw new Error("Booking account mismatch");
      }
      setBookings(data.bookings);
    } catch {
      setBookings([]);
      setVoucherBooking(null);
      if (!silent) toast.error("Failed to sync bookings with database");
    } finally {
      setIsRefreshing(false);
    }
  }, [userId]);

  // Real-time automatic polling every 5 seconds to sync with live database
  React.useEffect(() => {
    if (!userId) return;
    const initialFetch = window.setTimeout(() => fetchBookings(false), 0);
    const interval = setInterval(() => fetchBookings(true), 5000);
    return () => {
      window.clearTimeout(initialFetch);
      clearInterval(interval);
    };
  }, [userId, fetchBookings]);

  const handleCancelBooking = async (bookingId: string) => {
    if (!confirm("Are you sure you want to cancel this reservation?")) return;

    try {
      setCancellingId(bookingId);
      const res = await fetch("/api/bookings/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId }),
      });

      if (res.ok) {
        toast.success("Reservation cancelled successfully");
        if (voucherBooking?.id === bookingId) {
          setVoucherBooking((prev) => (prev ? { ...prev, status: "CANCELLED" } : null));
        }
        fetchBookings(false);
      } else {
        const err = await res.json();
        toast.error(err.error || "Could not cancel reservation");
      }
    } catch {
      toast.error("Error cancelling reservation");
    } finally {
      setCancellingId(null);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (activeTab === "ALL") return true;
    if (activeTab === "UPCOMING") return b.status === "CONFIRMED";
    return b.status === "CANCELLED";
  });

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white flex flex-col justify-between">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-neutral-200">
        <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div className="relative w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center">
              <Image
                src="/kohinoor-logo.png"
                alt="Hotel Kohinoor Diamond Logo"
                width={48}
                height={48}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col -space-y-0.5 sm:-space-y-1">
              <span className="text-[9px] sm:text-xs font-medium tracking-[0.2em] uppercase text-neutral-500">
                HOTEL
              </span>
              <span className="text-base sm:text-xl md:text-2xl font-semibold tracking-wide text-neutral-900">
                KOHINOOR
              </span>
            </div>
          </Link>

          {/* Right Action Group */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/book"
              className="flex items-center gap-1.5 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide bg-neutral-900 text-white hover:bg-black transition-colors cursor-pointer"
            >
              <span>Book Room</span>
              <ArrowRight size={13} className="hidden xs:inline" />
            </Link>

            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              title="Sign Out"
              aria-label="Sign Out"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-neutral-300 text-neutral-700 hover:text-black hover:border-black flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <LogOut size={14} className="sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[1440px] 2xl:max-w-8xl mx-auto w-full px-3.5 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-12 sm:pb-14">
        {/* Guest Profile Banner */}
        <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pb-4 border-b border-neutral-200">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-500 block mb-0.5">
              Guest Reservations Portal
            </span>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900 break-words">
              Welcome, {user?.name || "Valued Guest"}
            </h1>
            <p className="mt-0.5 text-xs text-neutral-600">
              Registered Mobile:{" "}
              <strong className="font-semibold text-neutral-900">
                {user?.phone || user?.email || "Contact unavailable"}
              </strong>
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-neutral-600 pt-1 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase text-neutral-500">Stays:</span>
              <span className="text-xs sm:text-sm font-semibold text-neutral-900">{bookings.length} Bookings</span>
            </div>
            <span className="text-neutral-300">|</span>
            <button
              onClick={() => fetchBookings(false)}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-neutral-300 text-neutral-700 hover:text-black text-xs font-medium cursor-pointer bg-white"
            >
              <RefreshCw size={12} className={isRefreshing ? "animate-spin" : ""} />
              <span>{isRefreshing ? "Syncing..." : "Sync"}</span>
            </button>
          </div>
        </div>

      {/* Filter Navigation Tabs - Horizontally scrollable on mobile */}
      <div className="mb-5 overflow-x-auto pb-1 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 scrollbar-none">
        <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-neutral-100 min-w-max">
          <button
            onClick={() => setActiveTab("ALL")}
            className={`px-3.5 sm:px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === "ALL" ? "bg-black text-white" : "text-neutral-600 hover:text-black"
            }`}
          >
            All ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab("UPCOMING")}
            className={`px-3.5 sm:px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === "UPCOMING" ? "bg-black text-white" : "text-neutral-600 hover:text-black"
            }`}
          >
            Upcoming ({bookings.filter((b) => b.status === "CONFIRMED").length})
          </button>
          <button
            onClick={() => setActiveTab("CANCELLED")}
            className={`px-3.5 sm:px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === "CANCELLED" ? "bg-black text-white" : "text-neutral-600 hover:text-black"
            }`}
          >
            Cancelled ({bookings.filter((b) => b.status === "CANCELLED").length})
          </button>
        </div>
      </div>

        {/* Real Hotel Booking Cards View */}
        {filteredBookings.length === 0 ? (
          <div className="p-8 sm:p-12 text-center rounded-lg border border-neutral-200 bg-white">
            <Building className="mx-auto text-neutral-400 mb-2" size={32} />
            <h3 className="text-sm sm:text-base font-semibold text-neutral-900">No Reservations In This View</h3>
            <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
              Plan your visit to Bhabua with Hotel Kohinoor. Clean rooms, 24x7 service and dining at Jai Prakash Chowk, Ward No. 4, Chainpur Road.
            </p>
            <Link
              href="/book"
              className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-neutral-900 text-white text-xs font-medium"
            >
              <span>Explore Rooms & Book</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-5">
            {filteredBookings.map((b) => {
              const inDate = formatDisplayDate(b.checkIn);
              const outDate = formatDisplayDate(b.checkOut);
              const awaitingUpiPayment = b.paymentMethod === "UPI" && b.paymentStatus === "PENDING";

              return (
                <div
                  key={b.id}
                  className="bg-white border border-neutral-200/90 rounded-2xl overflow-hidden flex flex-col"
                >
                  {/* Card Top Reference Strip */}
                  <div className="px-4 sm:px-6 py-3 bg-neutral-50/70 border-b border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
                      <span className="font-semibold text-neutral-900 font-mono text-[11px] sm:text-xs">
                        ID: {b.bookingNumber}
                      </span>
                      <span className="text-neutral-400 hidden xs:inline">•</span>
                      <span className="text-neutral-500 text-[11px] sm:text-xs">
                        Booked: {new Date(b.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center self-start sm:self-auto">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-semibold ${
                          awaitingUpiPayment
                            ? "bg-amber-50 text-amber-800 border border-amber-200"
                            : b.status === "CONFIRMED"
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            : "bg-neutral-100 text-neutral-600 border border-neutral-200"
                        }`}
                      >
                        {awaitingUpiPayment ? "Payment Pending" : b.status === "CONFIRMED" ? "Confirmed Reservation" : "Cancelled"}
                      </span>
                    </div>
                  </div>

                  {/* Card Main Body */}
                  <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start lg:items-center">
                    {/* Left: Room Thumbnail */}
                    <div className="lg:col-span-3 relative h-44 sm:h-48 lg:h-44 w-full rounded-xl overflow-hidden bg-neutral-100 border border-neutral-100">
                      <Image
                        src={b.roomImage || "/room-super-deluxe.jpg"}
                        alt={b.roomTitle}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Middle: Stay Itinerary & Guest Info */}
                    <div className="lg:col-span-6 space-y-3 sm:space-y-4 w-full">
                      <div>
                        <h3 className="text-base sm:text-xl font-semibold text-neutral-900">
                          {b.roomTitle}
                        </h3>
                        {!awaitingUpiPayment && b.assignedRoomNumbers?.length > 0 && (
                          <p className="mt-1 text-xs font-semibold text-emerald-800">
                            Assigned room{b.assignedRoomNumbers.length > 1 ? "s" : ""}:{" "}
                            {b.assignedRoomNumbers.map((roomNumber) => `Room ${roomNumber}`).join(", ")}
                          </p>
                        )}
                        <div className="flex items-center gap-1.5 text-xs text-neutral-500 mt-0.5">
                          <MapPin size={13} className="text-neutral-400 shrink-0" />
                          <span>Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101</span>
                        </div>
                      </div>

                      {/* Prominent Stay Dates Block */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 p-3.5 rounded-xl bg-neutral-50/70 border border-neutral-100 text-xs">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-neutral-500 block">
                            Check-In
                          </span>
                          <span className="font-semibold text-neutral-900 text-xs sm:text-sm block mt-0.5 leading-snug">
                            {inDate}
                          </span>
                          <span className="text-[10px] sm:text-[11px] text-neutral-500">12:00 PM</span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-neutral-500 block">
                            Check-Out
                          </span>
                          <span className="font-semibold text-neutral-900 text-xs sm:text-sm block mt-0.5 leading-snug">
                            {outDate}
                          </span>
                          <span className="text-[10px] sm:text-[11px] text-neutral-500">11:00 AM</span>
                        </div>
                        <div className="col-span-2 sm:col-span-1 pt-1 sm:pt-0">
                          <span className="text-[10px] uppercase tracking-wider text-neutral-500 block">
                            Stay Duration
                          </span>
                          <span className="font-semibold text-neutral-900 text-xs sm:text-sm block mt-0.5">
                            {b.nights} {b.nights > 1 ? "Nights" : "Night"}
                          </span>
                          <span className="text-[10px] sm:text-[11px] text-neutral-500 block">
                            {b.roomsCount} Room • {b.adults} Adults {b.children > 0 ? `+ ${b.children} Ch.` : ""}
                          </span>
                        </div>
                      </div>

                      <div className="text-xs text-neutral-600 flex flex-col xs:flex-row xs:flex-wrap gap-1 xs:gap-4 pt-0.5">
                        <span className="truncate">Guest: <strong className="text-neutral-900 font-medium">{b.guestName}</strong></span>
                        <span>Phone: <strong className="text-neutral-900 font-medium">{b.guestPhone}</strong></span>
                      </div>
                    </div>

                    {/* Right: Price & Hotel Actions */}
                    <div className="lg:col-span-3 w-full flex flex-col justify-between pt-3 sm:pt-4 lg:pt-0">
                      <div>
                        <div className="flex lg:block items-baseline justify-between">
                          <span className="text-[10px] uppercase tracking-wider text-neutral-500 block">
                            Total Payable
                          </span>
                          <div className="text-xl sm:text-2xl font-bold text-neutral-900 mt-0.5 font-poppins">
                            ₹{b.grandTotal.toLocaleString()}
                          </div>
                        </div>
                        <div className="flex lg:block items-center justify-between text-[11px] sm:text-xs text-neutral-600 mt-0.5">
                          <span>
                            {b.paymentMethod === "AT_HOTEL"
                              ? "Pay at Hotel (Cash / UPI)"
                              : b.paymentMethod === "UPI"
                                ? b.paymentStatus === "PAID" ? "UPI paid" : "UPI payment pending verification"
                                : b.paymentStatus === "PAID" ? "Paid Online" : "Online payment pending"}
                          </span>
                          <span className="text-[10px] sm:text-[11px] text-neutral-500 lg:block">
                            (Incl. ₹{b.taxes.toLocaleString()} GST)
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 sm:mt-5 space-y-2.5">
                        <button
                          onClick={() => setVoucherBooking(b)}
                          className="w-full py-2.5 px-3 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Download size={13} />
                          <span>View / Download Voucher</span>
                        </button>

                        <div className="flex items-center justify-between text-xs pt-0.5">
                          {b.status === "CONFIRMED" ? (
                            canCancelOnline(b.checkIn) ? (
                              <button
                                onClick={() => handleCancelBooking(b.id)}
                                disabled={cancellingId === b.id}
                                className="text-neutral-600 hover:text-red-700 underline cursor-pointer disabled:opacity-50 text-[11px] sm:text-xs"
                              >
                                {cancellingId === b.id ? "Cancelling..." : "Cancel Booking"}
                              </button>
                            ) : (
                              <span className="text-neutral-500 text-[11px] sm:text-xs">
                                Contact hotel for cancellation
                              </span>
                            )
                          ) : (
                            <span className="text-neutral-400 text-[11px] sm:text-xs">Reservation Cancelled</span>
                          )}

                          <a
                            href={mobileHref}
                            className="text-neutral-600 hover:text-black inline-flex items-center gap-1 ml-auto text-[11px] sm:text-xs"
                          >
                            <Phone size={12} />
                            <span>Help Desk</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer Support Info */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-neutral-600 gap-2 border-t border-neutral-200 pt-4">
          <span>Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101 - 24x7 Front Desk</span>
          <div className="font-medium text-neutral-900">
            Reception Desk: <a href={`tel:${landline.replace(/[^\d+]/g, "")}`} className="hover:underline">{landline}</a>
            {" / "}
            <a href={mobileHref} className="hover:underline">{mobile}</a>
          </div>
        </div>
      </main>

      {/* Official Voucher / Receipt Modal (Printable & Responsive) */}
      {voucherBooking && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3 sm:p-4 backdrop-blur-xs"
          onClick={() => setVoucherBooking(null)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-lg border border-neutral-300 p-4 sm:p-7 relative max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 sm:pb-4 border-b border-neutral-200 gap-2">
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-neutral-500 block">
                  Hotel Kohinoor • Booking Voucher
                </span>
                <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-0.5 truncate">
                  {voucherBooking.roomTitle}
                </h3>
                <span className="text-xs font-mono text-neutral-600 block mt-0.5">
                  Confirmation No: {voucherBooking.bookingNumber}
                </span>
              </div>
              <button
                onClick={() => setVoucherBooking(null)}
                className="w-8 h-8 rounded border border-neutral-200 text-neutral-600 hover:text-black flex items-center justify-center cursor-pointer shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Itinerary & Billing Breakdown */}
            <div className="py-4 sm:py-5 space-y-4 sm:space-y-5 text-xs sm:text-sm">
              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-neutral-700 pb-1.5 border-b border-neutral-100">
                  Guest & Stay Particulars
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-2.5 text-neutral-700">
                  <div>
                    <span className="text-neutral-500 block text-[11px] sm:text-xs">Primary Guest</span>
                    <span className="font-medium text-neutral-900">{voucherBooking.guestName}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[11px] sm:text-xs">Mobile Number</span>
                    <span className="font-medium text-neutral-900">{voucherBooking.guestPhone}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[11px] sm:text-xs">Check-In</span>
                    <span className="font-medium text-neutral-900">{voucherBooking.checkIn} (12:00 PM)</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[11px] sm:text-xs">Check-Out</span>
                    <span className="font-medium text-neutral-900">{voucherBooking.checkOut} (11:00 AM)</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[11px] sm:text-xs">Occupancy</span>
                    <span className="font-medium text-neutral-900">
                      {voucherBooking.nights} Nights • {voucherBooking.roomsCount} Room ({voucherBooking.adults} Adults
                      {voucherBooking.children > 0 ? `, ${voucherBooking.children} Children` : ""})
                    </span>
                  </div>
                  {!(voucherBooking.paymentMethod === "UPI" && voucherBooking.paymentStatus === "PENDING") &&
                    voucherBooking.assignedRoomNumbers?.length > 0 && (
                    <div>
                      <span className="text-neutral-500 block text-[11px] sm:text-xs">Assigned Room</span>
                      <span className="font-semibold text-emerald-800">
                        {voucherBooking.assignedRoomNumbers
                          .map((roomNumber) => `Room ${roomNumber}`)
                          .join(", ")}
                      </span>
                    </div>
                  )}
                  <div>
                    <span className="text-neutral-500 block text-[11px] sm:text-xs">Status</span>
                    <span className={`font-semibold ${
                      voucherBooking.paymentMethod === "UPI" && voucherBooking.paymentStatus === "PENDING"
                        ? "text-amber-700"
                        : voucherBooking.status === "CONFIRMED" ? "text-emerald-700" : "text-neutral-600"
                    }`}>
                      {voucherBooking.paymentMethod === "UPI" && voucherBooking.paymentStatus === "PENDING"
                        ? "Payment Pending"
                        : voucherBooking.status}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-neutral-700 pb-1.5 border-b border-neutral-100">
                  Payment Details
                </h4>
                <div className="pt-2 space-y-1.5 text-neutral-700 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Room Charges:</span>
                    <span className="font-medium text-neutral-900">₹{voucherBooking.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Taxes (GST):</span>
                    <span className="font-medium text-neutral-900">₹{voucherBooking.taxes.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-2 border-t border-b border-neutral-200 font-semibold text-neutral-900 text-sm">
                    <span>Grand Total:</span>
                    <span>₹{voucherBooking.grandTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs pt-1">
                    <span className="text-neutral-500">Payment Option:</span>
                    <span className="font-medium text-neutral-900">
                      {voucherBooking.paymentMethod === "AT_HOTEL"
                        ? "Pay at Hotel on Arrival"
                        : voucherBooking.paymentMethod === "UPI"
                          ? "UPI transfer"
                          : voucherBooking.paymentStatus === "PAID" ? "Online prepaid" : "Online payment pending"}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-500">Payment Status:</span>
                    <span className={`font-medium ${voucherBooking.paymentStatus === "PAID" ? "text-emerald-700" : "text-amber-700"}`}>
                      {voucherBooking.paymentStatus === "PAID" ? "Paid" : "Pending verification"}
                    </span>
                  </div>
                </div>
                {voucherBooking.paymentMethod === "UPI" && voucherBooking.paymentStatus === "PENDING" && (
                  <UpiPaymentQr
                    amount={voucherBooking.grandTotal}
                    bookingNumber={voucherBooking.bookingNumber}
                  />
                )}
              </div>

              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-neutral-700 pb-1.5 border-b border-neutral-100">
                  Important Hotel Instructions
                </h4>
                <p className="pt-1.5 text-xs text-neutral-600 leading-relaxed">
                  Please present a valid Government-approved photo ID (Aadhar / Voter Card / Passport) for each adult guest at reception upon check-in. Online cancellation is available until 24 hours before the scheduled 12:00 check-in; contact the hotel for later changes.
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3.5 border-t border-neutral-200 flex items-center justify-end gap-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded bg-neutral-900 text-white hover:bg-black text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Printer size={14} />
                <span>Print Voucher</span>
              </button>
              <button
                onClick={() => setVoucherBooking(null)}
                className="px-3.5 py-2 rounded border border-neutral-300 text-neutral-700 hover:text-black text-xs font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clean Bottom Footer */}
      <footer className="py-4 text-center text-xs text-neutral-500 font-normal border-t border-neutral-200 bg-white">
        <p>© 2026 Hotel Kohinoor, Bhabua. Guest Portal – All rights reserved.</p>
      </footer>
    </div>
  );
}
