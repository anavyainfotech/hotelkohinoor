"use client";

import { trackEvent } from "@/lib/analytics";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, Calendar, Users, MapPin, BedDouble, Phone, Mail, User, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { calculateRoomPrice } from "@/lib/room-pricing";
import { UpiPaymentQr } from "@/components/upi-payment-qr";

export interface BookingData {
  roomType: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  roomsCount: number;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingData: BookingData;
}

const roomPricing: Record<string, { id: string; price: number; name: string }> = {
  "Deluxe Double AC Room": { id: "room-deluxe-double-ac", price: 1799, name: "Deluxe Double AC Room" },
  "Super Deluxe AC Room": { id: "room-super-deluxe-ac", price: 2499, name: "Super Deluxe AC Room" },
  "Standard Double Bed AC": { id: "room-standard-double-ac", price: 1499, name: "Standard Double Bed AC" },
  "Standard Single Bed AC": { id: "room-standard-single-ac", price: 1199, name: "Standard Single Bed AC" },
  "Double Bed Non-AC (Cooler)": { id: "room-double-bed-non-ac", price: 999, name: "Double Bed Non-AC" },
  "Single Bed Non-AC (Cooler)": { id: "room-single-bed-non-ac", price: 599, name: "Single Bed Non-AC" },
};

export function BookingModal({ isOpen, onClose, bookingData }: BookingModalProps) {
  const router = useRouter();
  const { data: session } = useSession();

  const [step, setStep] = React.useState<"summary" | "guest_info" | "success">("summary");
  const [guestName, setGuestName] = React.useState("");
  const [guestPhone, setGuestPhone] = React.useState("");
  const [guestEmail, setGuestEmail] = React.useState("");
  const [specialRequest, setSpecialRequest] = React.useState("");
  const [paymentMethod, setPaymentMethod] = React.useState<"AT_HOTEL" | "UPI">("AT_HOTEL");
  const [confirmedBookingNumber, setConfirmedBookingNumber] = React.useState<string>("");
  const [confirmedGrandTotal, setConfirmedGrandTotal] = React.useState<number>(0);
  const [assignedRoomNumbers, setAssignedRoomNumbers] = React.useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [upiModalOpen, setUpiModalOpen] = React.useState(false);

  // Pre-fill user data if logged in
  React.useEffect(() => {
    if (session?.user) {
      if (session.user.name) setGuestName(session.user.name);
      const phone = (session.user as any).phone;
      if (phone) {
        setGuestPhone(phone);
      } else if (session.user.email && /^\d{10}@/.test(session.user.email)) {
        setGuestPhone(session.user.email.split("@")[0]);
      }
    }
  }, [session]);

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const nights = React.useMemo(() => {
    if (!bookingData.checkIn || !bookingData.checkOut) return 1;
    const start = new Date(bookingData.checkIn).getTime();
    const end = new Date(bookingData.checkOut).getTime();
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [bookingData.checkIn, bookingData.checkOut]);

  const selectedRoom = roomPricing[bookingData.roomType] || roomPricing["Deluxe Double AC Room"];
  const adults = Number(bookingData.guests.match(/(\d+)\s+Adult/i)?.[1] ?? 2);
  const children = Number(bookingData.guests.match(/(\d+)\s+Child/i)?.[1] ?? 0);
  const pricing = calculateRoomPrice(
    selectedRoom.id,
    selectedRoom.price,
    nights,
    bookingData.roomsCount || 1,
    adults + children
  );
  const { roomTotal, additionalGuestTotal, taxes, grandTotal } = pricing;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user) {
      toast.error("Please sign in before making a booking");
      resetAndClose();
      router.push("/login");
      return;
    }
    if (!guestPhone || guestPhone.length < 10) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomId: selectedRoom.id,
          checkIn: bookingData.checkIn,
          checkOut: bookingData.checkOut,
          nights,
          roomsCount: bookingData.roomsCount || 1,
          adults,
          children,
          guestName: guestName || "Valued Guest",
          guestPhone,
          guestEmail: guestEmail.trim(),
          specialRequest,
          paymentMethod,
          idempotencyKey: globalThis.crypto.randomUUID(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to confirm reservation");
        setIsSubmitting(false);
        return;
      }

      setConfirmedBookingNumber(data.booking?.bookingNumber || "CONFIRMED");
      setConfirmedGrandTotal(data.booking?.grandTotal);
      setAssignedRoomNumbers(data.booking?.assignedRoomNumbers ?? []);
      setStep("success");
      if (res.status === 201) trackEvent("booking_confirmed", selectedRoom.id);
      setUpiModalOpen(paymentMethod === "UPI");
    } catch {
      toast.error("Network error while creating booking");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setStep("summary");
    onClose();
  };

  const handleGoToMyBookings = () => {
    resetAndClose();
    router.push("/my-bookings");
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {/* Mobile: Bottom-aligned sheet / Desktop: Centered modal */}
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal / Bottom Sheet Window */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative w-full max-w-2xl bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-neutral-100 overflow-hidden z-10 flex flex-col max-h-[92vh] sm:max-h-[90vh]"
        >
          {/* Mobile Drag Indicator Bar */}
          <div className="sm:hidden w-12 h-1.5 bg-neutral-200 rounded-full mx-auto mt-3 mb-1" />

          {/* Header */}
          <div className="flex items-center justify-between px-5 sm:px-7 py-3 sm:py-4 border-b border-neutral-100 bg-[#fcfbf9] shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <div>
                <h3 className="text-base sm:text-lg font-medium text-neutral-900 leading-tight">
                  {step === "success"
                    ? paymentMethod === "UPI" ? "UPI Payment" : "Booking Details"
                    : "Room Available"}
                </h3>
                <span className="text-[11px] text-neutral-500 font-light block">
                  Hotel Kohinoor • Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101
                </span>
              </div>
            </div>
            <button
              onClick={resetAndClose}
              className="p-1.5 text-neutral-400 hover:text-black transition-colors rounded-full hover:bg-neutral-100"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>

          {/* Scrollable Modal Content */}
          <div className="p-5 sm:p-8 overflow-y-auto">
            {step === "summary" && (
              <div>
                {/* Available Alert Banner */}
                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-sm bg-emerald-50 border border-emerald-200 text-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                    <span>3 rooms available for your dates.</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] bg-emerald-200 text-emerald-900 font-semibold px-2 py-0.5 rounded-sm uppercase tracking-wider w-fit">
                    Instant Confirmation
                  </span>
                </div>

                {/* Stay Details Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-xl sm:rounded-sm bg-[#fcfbf9] border border-neutral-200/60 mb-5 text-xs">
                  <div>
                    <span className="text-neutral-400 block font-medium uppercase tracking-wider text-[10px]">Room</span>
                    <span className="text-neutral-900 font-medium mt-0.5 block truncate">{selectedRoom.name}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block font-medium uppercase tracking-wider text-[10px]">Check-In</span>
                    <span className="text-neutral-900 font-medium mt-0.5 block">{bookingData.checkIn}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block font-medium uppercase tracking-wider text-[10px]">Check-Out</span>
                    <span className="text-neutral-900 font-medium mt-0.5 block">{bookingData.checkOut}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block font-medium uppercase tracking-wider text-[10px]">Duration</span>
                    <span className="text-neutral-900 font-medium mt-0.5 block">{nights} Night(s)</span>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2 text-xs sm:text-sm py-3.5 border-y border-neutral-100 font-light">
                  <div className="flex justify-between text-neutral-600">
                    <span>₹{selectedRoom.price} × {nights} Night(s) × {bookingData.roomsCount || 1} Room</span>
                    <span className="font-medium text-neutral-900">₹{roomTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-neutral-600 text-xs">
                    <span>{taxes > 0 ? "GST (5%)" : "GST"}</span>
                    <span>₹{taxes.toLocaleString()}</span>
                  </div>
                  {additionalGuestTotal > 0 && (
                    <div className="flex justify-between text-neutral-600 text-xs">
                      <span>Extra guest</span>
                      <span>₹{additionalGuestTotal.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm sm:text-base font-semibold text-neutral-900 pt-2 border-t border-neutral-100">
                    <span>Total Payable</span>
                    <span className="text-base sm:text-lg text-neutral-900">₹{grandTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Free Inclusions */}
                <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-3 text-xs text-neutral-500 font-light">
                  <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-600 shrink-0" /> Free online cancellation until 24h before 12:00 check-in</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-600 shrink-0" /> Pay directly at Hotel check-in</span>
                </div>

                {/* Next Button */}
                <button
                  onClick={() => setStep("guest_info")}
                  className="w-full mt-6 py-3.5 rounded-full bg-black text-white hover:bg-neutral-800 text-sm font-medium tracking-wide transition-all cursor-pointer shadow-md active:scale-98"
                >
                  Continue with Guest Details
                </button>
              </div>
            )}

            {step === "guest_info" && (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                  <h4 className="text-sm sm:text-base font-medium text-neutral-900">Guest Information</h4>
                  <button
                    type="button"
                    onClick={() => setStep("summary")}
                    className="text-xs text-neutral-500 hover:text-black underline"
                  >
                    Back to Summary
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Ramesh Chandra"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl sm:rounded-sm border border-neutral-200 text-sm focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type="tel"
                        required
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl sm:rounded-sm border border-neutral-200 text-sm focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl sm:rounded-sm border border-neutral-200 text-sm focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Selection */}
                <div>
                  <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1.5">
                    Payment Preference
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div
                      className={`p-3 rounded-xl sm:rounded-sm border cursor-pointer flex items-center gap-2.5 text-xs ${
                        paymentMethod === "AT_HOTEL"
                          ? "border-black bg-neutral-50 font-medium"
                          : "border-neutral-200 text-neutral-600"
                      }`}
                    >
                      <input type="radio" name="paymentMethod" checked={paymentMethod === "AT_HOTEL"} onChange={() => setPaymentMethod("AT_HOTEL")} />
                      <span>Pay at Hotel Desk (Cash / UPI)</span>
                    </div>
                    <label
                      className={`p-3 rounded-xl sm:rounded-sm border cursor-pointer flex items-center gap-2.5 text-xs ${
                        paymentMethod === "UPI"
                          ? "border-black bg-neutral-50 font-medium"
                          : "border-neutral-200 text-neutral-600"
                      }`}
                    >
                      <input type="radio" name="paymentMethod" checked={paymentMethod === "UPI"} onChange={() => setPaymentMethod("UPI")} />
                      <span>Pay now by UPI (QR)</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    placeholder="e.g. Late check-in, temple taxi assistance..."
                    className="w-full px-3 py-2 rounded-xl sm:rounded-sm border border-neutral-200 text-xs focus:outline-none focus:border-black resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full bg-black text-white hover:bg-neutral-800 text-sm font-medium tracking-wide transition-all cursor-pointer shadow-md active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <span>{isSubmitting ? "Confirming..." : `Confirm Booking (₹${grandTotal.toLocaleString()})`}</span>
                  {!isSubmitting && <ArrowRight size={16} />}
                </button>
              </form>
            )}

            {step === "success" && (
              <div className="py-4 text-center">
                {paymentMethod !== "UPI" && (
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-3">
                    <CheckCircle2 size={32} />
                  </div>
                )}
                <h3 className="text-xl sm:text-2xl font-medium text-neutral-900">
                  {paymentMethod === "UPI" ? "Complete your UPI payment" : "Booking details received"}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 font-light max-w-sm mx-auto">
                  {paymentMethod === "UPI"
                    ? "Scan the payment QR to continue. Payment will be verified by the hotel."
                    : <>Thank you, <strong>{guestName || "Guest"}</strong>. Pay at the hotel on arrival.</>}
                </p>

                {/* Booking Voucher Summary */}
                <div className="my-5 p-4 rounded-xl sm:rounded-sm bg-white border border-neutral-200 max-w-md mx-auto text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">{paymentMethod === "UPI" ? "Payment Reference:" : "Booking Reference:"}</span>
                    <span className="font-semibold text-neutral-900">{confirmedBookingNumber}</span>
                  </div>
                  {paymentMethod !== "UPI" && assignedRoomNumbers.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Assigned Room:</span>
                      <span className="font-semibold text-emerald-800">
                        {assignedRoomNumbers.map((roomNumber) => `Room ${roomNumber}`).join(", ")}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Guest Phone:</span>
                    <span className="font-medium text-neutral-900">{guestPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Room:</span>
                    <span className="font-medium text-neutral-900 truncate pl-2">{selectedRoom.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Dates:</span>
                    <span className="font-medium text-neutral-900">{bookingData.checkIn} to {bookingData.checkOut}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Total:</span>
                    <span className="font-bold text-neutral-900">₹{grandTotal.toLocaleString()}</span>
                  </div>
                </div>
                {paymentMethod === "UPI" && (
                  <button
                    type="button"
                    onClick={() => setUpiModalOpen(true)}
                    className="mb-5 rounded-full bg-black px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-neutral-800"
                  >
                    Open payment QR
                  </button>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                  <button
                    onClick={handleGoToMyBookings}
                    className="w-full sm:w-auto px-7 py-3 rounded-full bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>View in My Bookings</span>
                    <ArrowRight size={14} />
                  </button>
                  <button
                    onClick={resetAndClose}
                    className="w-full sm:w-auto px-6 py-3 rounded-full border border-neutral-300 text-xs font-semibold uppercase tracking-wider text-neutral-800 hover:bg-neutral-50 transition-all text-center cursor-pointer"
                  >
                    Done & Return
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
        {upiModalOpen && paymentMethod === "UPI" && (
          <div
            className="absolute inset-0 z-[60] flex items-center justify-center bg-black/60 p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-upi-payment-title"
            onClick={() => setUpiModalOpen(false)}
          >
            <div
              className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 id="modal-upi-payment-title" className="text-base font-semibold sm:text-lg">Scan to pay by UPI</h2>
                <button
                  type="button"
                  onClick={() => setUpiModalOpen(false)}
                  className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
                  aria-label="Close payment QR"
                >
                  <X size={18} />
                </button>
              </div>
              <UpiPaymentQr amount={confirmedGrandTotal} bookingNumber={confirmedBookingNumber} />
            </div>
          </div>
        )}
      </div>
    </AnimatePresence>
  );
}
