"use client";

import * as React from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import {
  CalendarDays,
  DoorOpen,
  ExternalLink,
  Hotel,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Settings,
  X,
} from "lucide-react";
import type { BookingItem } from "@/lib/db";
import { Skeleton } from "@/components/skeleton";
import { AdminControlPanel, type AdminSection } from "./admin-control-panels";

const pageSize = 25;
const adminNavItems = [
  { section: "overview", label: "Dashboard", icon: LayoutDashboard },
  { section: "bookings", label: "Bookings & payments", icon: CalendarDays },
  { section: "rooms", label: "Rooms & availability", icon: DoorOpen },
  { section: "enquiries", label: "Enquiries", icon: MessageSquareText },
  { section: "settings", label: "Hotel settings", icon: Settings },
] as const;

function formatDate(value: string) {
  const date = new Date(`${value.slice(0, 10)}T12:00:00+05:30`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function formatDateTime(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

function paymentLabel(booking: BookingItem) {
  if (booking.paymentStatus === "PAID") return "Paid";
  if (booking.paymentMethod === "UPI") return "UPI · pending verification";
  return "Pay at hotel · due";
}

function BookingDetailsDialog({ booking, onClose }: {
  booking: BookingItem;
  onClose: () => void;
}) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const details = [
    ["Guest", booking.guestName],
    ["Phone", booking.guestPhone],
    ["Guest email", booking.guestEmail],
    ["Status", booking.status],
    ["Room type", booking.roomTitle],
    ["Room assignment", booking.assignedRoomNumbers.join(", ") || "Not assigned"],
    ["Check-in", formatDate(booking.checkIn)],
    ["Check-out", formatDate(booking.checkOut)],
    ["Stay", `${booking.nights} night(s) · ${booking.roomsCount} room(s)`],
    ["Guests", `${booking.adults} adult(s), ${booking.children} child(ren)`],
    ["Payment", paymentLabel(booking)],
    ["Booking total", `₹${booking.grandTotal.toLocaleString("en-IN")}`],
    ["Booking created", formatDateTime(booking.createdAt)],
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="booking-details-title"
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-xl border border-neutral-200 bg-white p-0 text-neutral-900 shadow-xl backdrop:bg-black/50"
    >
      <div>
        <header className="sticky top-0 flex items-start justify-between gap-4 border-b border-neutral-200 bg-white px-5 py-4 sm:px-6">
          <div>
            <h2 id="booking-details-title" className="text-lg font-semibold">Booking details</h2>
            <p className="mt-1 text-sm text-neutral-600">{booking.bookingNumber}</p>
          </div>
          <button
            type="button"
            aria-label="Close booking details"
            className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-900"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={20} />
          </button>
        </header>

        <div className="px-5 py-5 sm:px-6">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm sm:gap-x-6">
            {details.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-xs text-neutral-500">{label}</dt>
                <dd className="mt-1 break-words font-medium">{value || "—"}</dd>
              </div>
            ))}
            <div className="col-span-2 border-t border-neutral-200 pt-4">
              <dt className="text-xs text-neutral-500">Special request</dt>
              <dd className="mt-1 whitespace-pre-wrap break-words font-medium">{booking.specialRequest || "None"}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-neutral-500">Any refund must be handled manually.</p>
        </div>
      </div>
    </dialog>
  );
}

export default function AdminBookingsClient({ initialDashboard }: { initialDashboard: React.ReactNode }) {
  const [bookings, setBookings] = React.useState<BookingItem[]>([]);
  const [total, setTotal] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [status, setStatus] = React.useState<BookingItem["status"] | "ALL">("ALL");
  const [search, setSearch] = React.useState("");
  const [appliedSearch, setAppliedSearch] = React.useState("");
  const [detailsId, setDetailsId] = React.useState<string | null>(null);
  const [cancellingId, setCancellingId] = React.useState<string | null>(null);
  const [confirmingPaymentId, setConfirmingPaymentId] = React.useState<string | null>(null);
  const [refreshKey, setRefreshKey] = React.useState(0);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [notice, setNotice] = React.useState("");
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<AdminSection>("overview");
  const [showInitialDashboard, setShowInitialDashboard] = React.useState(true);

  React.useEffect(() => {
    if (activeSection !== "bookings") return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError("");
      const params = new URLSearchParams({
        page: String(page),
        status,
        search: appliedSearch,
      });

      try {
        const response = await fetch(`/api/admin/bookings?${params}`, {
          signal: controller.signal,
        });
        const data = await response.json() as {
          bookings?: BookingItem[];
          total?: number;
          error?: string;
        };
        if (!response.ok) throw new Error(data.error || "Could not load bookings.");
        if (!Array.isArray(data.bookings) || typeof data.total !== "number") {
          throw new Error("The server returned an invalid bookings response.");
        }
        setBookings(data.bookings);
        setTotal(data.total);
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(fetchError instanceof Error ? fetchError.message : "Could not load bookings.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 0);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [activeSection, page, status, appliedSearch, refreshKey]);

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
    setAppliedSearch(search.trim());
  };

  const cancelBooking = async (booking: BookingItem) => {
    const refundNote = booking.paymentStatus === "PAID"
      ? " Any refund must be handled manually outside the website."
      : "";
    if (!window.confirm(`Cancel ${booking.bookingNumber}? Admin cancellation can override the 24-hour limit.${refundNote}`)) {
      return;
    }

    setCancellingId(booking.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/bookings/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId: booking.id }),
      });
      const data = await response.json() as { error?: string; message?: string };
      if (!response.ok) throw new Error(data.error || "Could not cancel booking.");
      setNotice(`${booking.bookingNumber} cancelled. Handle any eligible refund separately.`);
      setRefreshKey((current) => current + 1);
    } catch (cancelError) {
      setError(cancelError instanceof Error ? cancelError.message : "Could not cancel booking.");
    } finally {
      setCancellingId(null);
    }
  };

  const confirmUpiPayment = async (booking: BookingItem) => {
    if (!window.confirm(
      `Confirm that the UPI payment for ${booking.bookingNumber} has been received in the hotel's account?`
    )) {
      return;
    }

    setConfirmingPaymentId(booking.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/bookings/confirm-upi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId: booking.id }),
      });
      const data = await response.json() as { error?: string; message?: string };
      if (!response.ok) throw new Error(data.error || "Could not confirm UPI payment.");
      setNotice(`${booking.bookingNumber} UPI payment marked as paid.`);
      setRefreshKey((current) => current + 1);
    } catch (confirmationError) {
      setError(confirmationError instanceof Error
        ? confirmationError.message
        : "Could not confirm UPI payment.");
    } finally {
      setConfirmingPaymentId(null);
    }
  };

  const selectedBooking = bookings.find((booking) => booking.id === detailsId);
  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close admin menu"
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        id="admin-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-neutral-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-neutral-200 px-5">
          <Link href="/admin" className="flex items-center gap-3" onClick={() => setSidebarOpen(false)}>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-800">
              <Hotel size={20} strokeWidth={1.7} />
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-wide">HOTEL KOHINOOR</span>
              <span className="mt-0.5 block text-[11px] text-neutral-500">Administration</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Close admin menu"
            className="rounded-md p-2 text-neutral-500 hover:bg-neutral-100 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="px-3 py-6" aria-label="Admin menu">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
            Workspace
          </p>
          <div className="space-y-1">
            {adminNavItems.map(({ section, label, icon: Icon }) => (
              <button
                key={section}
                type="button"
                onClick={() => {
                  setActiveSection(section);
                  setDetailsId(null);
                  if (section !== "overview") setShowInitialDashboard(false);
                  setSidebarOpen(false);
                }}
                aria-current={activeSection === section ? "page" : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  activeSection === section
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
              >
                <Icon size={17} strokeWidth={1.8} />
                {label}
              </button>
            ))}
          </div>
        </nav>

        <div className="mt-auto space-y-1 border-t border-neutral-200 p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <ExternalLink size={17} strokeWidth={1.8} />
            View website
          </Link>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <LogOut size={17} strokeWidth={1.8} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="min-h-screen lg:pl-64">
        <div className={`mx-auto px-4 py-6 sm:px-8 sm:py-10 ${activeSection === "settings" ? "w-full" : "max-w-7xl"}`}>
          <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <button
                type="button"
                aria-label="Open admin menu"
                aria-controls="admin-sidebar"
                aria-expanded={sidebarOpen}
                className="mt-1 rounded-lg border border-neutral-300 bg-white p-2 text-neutral-700 hover:bg-neutral-100 lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu size={18} />
              </button>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                  Hotel Kohinoor · Admin
                </p>
                <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">
                  {adminNavItems.find((item) => item.section === activeSection)?.label}
                </h1>
                <p className="mt-2 text-sm text-neutral-600">
                  {activeSection === "overview"
                    ? "A quick view of hotel bookings, arrivals and tasks needing attention."
                    : activeSection === "bookings"
                      ? "Search reservations, review guest details and manage payments or cancellations."
                      : activeSection === "rooms"
                        ? "Manage room rates, inventory and availability blocks."
                        : activeSection === "enquiries"
                          ? "Review website enquiries and track follow-up."
                          : "Update the hotel contact details and UPI destination shown to guests."}
                </p>
              </div>
            </div>
          </header>

          {activeSection === "bookings" ? (
          <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
          <form onSubmit={submitSearch} className="mb-5 flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="booking-search">Search bookings</label>
            <input
              id="booking-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Booking ref, guest, phone, email or room"
              className="min-w-0 flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-700 focus:outline-none"
            />
            <label className="sr-only" htmlFor="booking-status">Filter by booking status</label>
            <select
              id="booking-status"
              value={status}
              onChange={(event) => {
                setPage(1);
                setStatus(event.target.value as BookingItem["status"] | "ALL");
              }}
              className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"
            >
              <option value="ALL">All statuses</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="COMPLETED">Completed</option>
            </select>
            <button
              type="submit"
              className="rounded-lg bg-neutral-900 px-5 py-2 text-sm font-semibold text-white hover:bg-neutral-700"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setRefreshKey((current) => current + 1)}
              className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-100"
            >
              Refresh
            </button>
          </form>

          {notice && (
            <p className="mb-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
              {notice}
            </p>
          )}
          {error && (
            <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
              {error}
            </p>
          )}

          <div className="mb-3 flex items-center justify-between text-xs text-neutral-500">
            <span>{loading ? "Loading bookings…" : `${total} booking(s)`}</span>
            <span>Page {page} of {pageCount}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-y border-neutral-200 bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
                  <th className="px-3 py-3 font-semibold">Booking</th>
                  <th className="px-3 py-3 font-semibold">Guest</th>
                  <th className="px-3 py-3 font-semibold">Stay</th>
                  <th className="px-3 py-3 font-semibold">Payment</th>
                  <th className="px-3 py-3 font-semibold">Status</th>
                  <th className="px-3 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading && bookings.length === 0 ? (
                  Array.from({ length: 4 }, (_, index) => (
                    <tr key={index} aria-hidden="true" className="border-b border-neutral-100">
                      {Array.from({ length: 6 }, (_, column) => (
                        <td key={column} className="px-3 py-4">
                          <Skeleton className="h-4 w-20" />
                          <Skeleton className="mt-2 h-3 w-12" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : !loading && bookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-3 py-12 text-center text-neutral-500">
                      No bookings match this search.
                    </td>
                  </tr>
                ) : bookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-neutral-100 align-top">
                    <td className="px-3 py-4">
                      <strong className="block text-neutral-900">{booking.bookingNumber}</strong>
                      <span className="mt-1 block text-xs text-neutral-500">{booking.roomTitle}</span>
                      <span className="block text-xs text-neutral-500">
                        {booking.roomsCount} room(s) · ₹{booking.grandTotal.toLocaleString("en-IN")}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <span className="block font-medium">{booking.guestName}</span>
                      <a className="mt-1 block text-xs text-neutral-600 hover:underline" href={`tel:${booking.guestPhone}`}>
                        {booking.guestPhone}
                      </a>
                      <a className="block text-xs text-neutral-600 hover:underline" href={`mailto:${booking.guestEmail}`}>
                        {booking.guestEmail}
                      </a>
                    </td>
                    <td className="px-3 py-4 text-xs leading-5 text-neutral-700">
                      <span className="block">{formatDate(booking.checkIn)} – {formatDate(booking.checkOut)}</span>
                      <span>{booking.nights} night(s) · {booking.adults} adult(s), {booking.children} child(ren)</span>
                    </td>
                    <td className="px-3 py-4 text-xs">
                      <span className="block">{booking.paymentMethod.replace("_", " ")}</span>
                      <span className={booking.paymentStatus === "PAID" ? "text-emerald-700" : "text-amber-700"}>
                        {paymentLabel(booking)}
                      </span>
                      {booking.paymentMethod === "UPI" && booking.paymentStatus === "PENDING" && (
                        <button
                          type="button"
                          onClick={() => confirmUpiPayment(booking)}
                          disabled={confirmingPaymentId === booking.id}
                          className="mt-2 block text-left font-semibold text-emerald-800 underline underline-offset-2 disabled:opacity-50"
                        >
                          {confirmingPaymentId === booking.id ? "Confirming…" : "Confirm received"}
                        </button>
                      )}
                    </td>
                    <td className="px-3 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        booking.status === "CONFIRMED"
                          ? "bg-emerald-50 text-emerald-800"
                          : booking.status === "CANCELLED"
                            ? "bg-neutral-100 text-neutral-600"
                            : "bg-blue-50 text-blue-800"
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex flex-col items-start gap-2">
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => setDetailsId(booking.id)}
                          className="text-xs font-semibold text-neutral-700 underline underline-offset-2"
                        >
                          Details
                        </button>
                        {booking.status === "CONFIRMED" && (
                          <button
                            type="button"
                            onClick={() => cancelBooking(booking)}
                            disabled={cancellingId === booking.id}
                            className="text-xs font-semibold text-red-700 underline underline-offset-2 disabled:opacity-50"
                          >
                            {cancellingId === booking.id ? "Cancelling…" : "Cancel"}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-neutral-200 pt-4">
            <span className="text-xs text-neutral-500">
              Showing {total === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page <= 1 || loading}
                className="rounded-lg border border-neutral-300 px-3 py-2 text-xs font-medium disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
                disabled={page >= pageCount || loading}
                className="rounded-lg border border-neutral-300 px-3 py-2 text-xs font-medium disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
          </section>
          ) : (
            showInitialDashboard ? initialDashboard : <AdminControlPanel section={activeSection} />
          )}
        </div>
      </main>
      {activeSection === "bookings" && selectedBooking && (
        <BookingDetailsDialog booking={selectedBooking} onClose={() => setDetailsId(null)} />
      )}
    </div>
  );
}
