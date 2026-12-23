"use client";

import { trackEvent } from "@/lib/analytics";

import { useHotelSettings } from "@/lib/use-hotel-settings";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Skeleton } from "@/components/skeleton";
import {
  Users,
  Maximize2,
  Wind,
  Check,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Phone,
  BedDouble,
  CheckCircle2,
  Clock,
  ArrowLeft,
} from "lucide-react";
import { format, addDays, startOfToday } from "date-fns";
import { toast } from "sonner";
import { RoomItem } from "@/lib/db";
import { calculateRoomPrice } from "@/lib/room-pricing";

export default function BookingClient({ initialRooms = [] }: { initialRooms?: RoomItem[] }) {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-white dark:bg-neutral-950 px-4 sm:px-6 lg:px-8 py-10 max-w-6xl mx-auto space-y-6">
          <Skeleton className="h-10 w-64" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4">
              <Skeleton className="h-44 w-full rounded-xl" />
              <Skeleton className="h-64 w-full rounded-xl" />
            </div>
            <div className="lg:col-span-4">
              <Skeleton className="h-80 w-full rounded-xl" />
            </div>
          </div>
        </div>
      }
    >
      <BookingContent initialRooms={initialRooms} />
    </React.Suspense>
  );
}

function BookingContent({ initialRooms = [] }: { initialRooms?: RoomItem[] }) {
  const router = useRouter();
  const { mobile } = useHotelSettings();
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const [rooms, setRooms] = React.useState<RoomItem[]>(initialRooms);
  const [loadingRooms, setLoadingRooms] = React.useState(false);
  const [availabilityChecked, setAvailabilityChecked] = React.useState(false);
  const [availabilityError, setAvailabilityError] = React.useState(false);
  const availabilityRequestId = React.useRef(0);

  // Search/Filter state
  const [minDate, setMinDate] = React.useState("");
  const [checkIn, setCheckIn] = React.useState("");
  const [checkOut, setCheckOut] = React.useState("");
  const [adults, setAdults] = React.useState(2);
  const [childrenCount, setChildrenCount] = React.useState(0);
  const [roomsCount, setRoomsCount] = React.useState(1);

  // Helper: match a room from list by URL param
  const matchRoomByParam = React.useCallback((list: RoomItem[], param: string): RoomItem | undefined => {
    const lowerParam = param.toLowerCase().trim();
    return (
      list.find((room) => room.id.toLowerCase() === lowerParam) ??
      list.find((room) => room.slug.toLowerCase() === lowerParam || room.title.toLowerCase() === lowerParam) ??
      list.find((room) => room.slug.toLowerCase().includes(lowerParam) || lowerParam.includes(room.slug.toLowerCase()) || room.title.toLowerCase().includes(lowerParam))
    );
  }, []);

  // Selected room category
  const [selectedRoom, setSelectedRoom] = React.useState<RoomItem | null>(null);

  const reservationSummaryRef = React.useRef<HTMLDivElement>(null);
  const [reservationSummaryVisible, setReservationSummaryVisible] = React.useState(false);

  // Guest details form
  const [submitting, setSubmitting] = React.useState(false);

  // On mount: set initial selectedRoom from initialRooms + URL param, or fallback to /api/rooms
  React.useEffect(() => {
    const selectFromList = (list: RoomItem[]) => {
      if (list.length === 0) return;
      const paramRoom = searchParams.get("room");
      setSelectedRoom(paramRoom ? matchRoomByParam(list, paramRoom) ?? null : list[0]);
    };

    if (initialRooms.length > 0) {
      selectFromList(initialRooms);
      return;
    }

    setLoadingRooms(true);
    fetch("/api/rooms")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Failed to fetch rooms"))))
      .then((data) => {
        const fetched: RoomItem[] = Array.isArray(data?.rooms) ? data.rooms : [];
        if (fetched.length > 0) {
          setRooms(fetched);
          selectFromList(fetched);
        }
      })
      .catch((err) => {
        console.error("Failed to load rooms:", err);
      })
      .finally(() => {
        setLoadingRooms(false);
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  React.useEffect(() => {
    const summary = reservationSummaryRef.current;
    if (!summary) return;

    const observer = new IntersectionObserver(
      ([entry]) => setReservationSummaryVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(summary);
    return () => observer.disconnect();
  }, []);

  // Read URL search params (only on mount / param change)
  React.useEffect(() => {
    const today = startOfToday();
    const todayStr = format(today, "yyyy-MM-dd");
    const nextDayStr = format(addDays(today, 1), "yyyy-MM-dd");
    setMinDate(todayStr);

    const readDateParam = (value: string | null) => {
      if (!value) return null;
      const date = new Date(`${value}T00:00:00`);
      return !Number.isNaN(date.getTime()) && format(date, "yyyy-MM-dd") === value ? value : null;
    };
    const requestedCheckIn = readDateParam(searchParams.get("checkIn"));
    const paramCheckIn = requestedCheckIn && requestedCheckIn >= todayStr ? requestedCheckIn : todayStr;
    const requestedCheckOut = readDateParam(searchParams.get("checkOut"));
    const paramCheckOut = requestedCheckOut && requestedCheckOut > paramCheckIn
      ? requestedCheckOut
      : format(addDays(new Date(`${paramCheckIn}T00:00:00`), 1), "yyyy-MM-dd");
    const paramAdults = searchParams.get("adults");
    const paramChildren = searchParams.get("children");
    const paramRooms = searchParams.get("rooms");

    setCheckIn(paramCheckIn);
    setCheckOut(paramCheckOut || nextDayStr);
    if (paramAdults) setAdults(Number(paramAdults) || 2);
    if (paramChildren) setChildrenCount(Number(paramChildren) || 0);
    if (paramRooms) setRoomsCount(Number(paramRooms) || 1);
  }, [searchParams]);

  // Check availability on initial query dates and whenever the dates change.
  const fetchRoomsForDates = React.useCallback(
    (ci: string, co: string) => {
      const requestId = ++availabilityRequestId.current;
      if (!ci || !co || ci >= co) {
        setAvailabilityChecked(false);
        setAvailabilityError(false);
        setLoadingRooms(false);
        return;
      }

      setLoadingRooms(true);
      setAvailabilityChecked(false);
      setAvailabilityError(false);
      fetch(`/api/rooms?checkIn=${encodeURIComponent(ci)}&checkOut=${encodeURIComponent(co)}`)
        .then((res) => {
          if (!res.ok) throw new Error("Availability request failed");
          return res.json();
        })
        .then((data) => {
          if (!Array.isArray(data?.rooms)) throw new Error("Invalid availability response");
          const fetchedRooms: RoomItem[] = data.rooms;
          if (requestId !== availabilityRequestId.current) return;
          trackEvent("check_availability");
          setRooms(fetchedRooms);
          const requestedRoom = searchParams.get("room");
          setSelectedRoom((previous) => {
            if (requestedRoom) {
              return matchRoomByParam(fetchedRooms, requestedRoom) ?? null;
            }
            const availableRooms = fetchedRooms.filter((room) => room.totalRooms > 0);
            return availableRooms.find((room) => room.id === previous?.id) ?? availableRooms[0] ?? null;
          });
          if (requestId === availabilityRequestId.current) setAvailabilityChecked(true);
        })
        .catch(() => {
          if (requestId === availabilityRequestId.current) {
            setAvailabilityError(true);
            toast.error("Could not check room availability. Please try again.");
          }
        })
        .finally(() => {
          if (requestId === availabilityRequestId.current) setLoadingRooms(false);
        });
    },
    [searchParams, matchRoomByParam]
  );

  React.useEffect(() => {
    const timer = window.setTimeout(() => fetchRoomsForDates(checkIn, checkOut), 0);
    return () => window.clearTimeout(timer);
  }, [checkIn, checkOut, fetchRoomsForDates]);

  const handleRoomSelect = (room: RoomItem) => {
    setSelectedRoom(room);
  };

  // Calculate nights
  const nights = React.useMemo(() => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const maxGuestsPerRoom = React.useMemo(() => {
    if (!selectedRoom) return 1;
    // Single non-AC = 1, Single AC = 2, Double = 3
    if (selectedRoom.id === "room-single-bed-non-ac") return 1;
    if (selectedRoom.id === "room-standard-single-ac") return 2;
    const match = selectedRoom.guests.match(/(\d+)(?:-(\d+))?\s*Guests?/i);
    return match ? Number(match[2] || match[1]) : 3;
  }, [selectedRoom]);

  const maxAllowedGuests = maxGuestsPerRoom * roomsCount;
  const remainingGuestLimit = Math.max(maxAllowedGuests - childrenCount, 1);
  const remainingChildLimit = Math.max(maxAllowedGuests - adults, 0);

  React.useEffect(() => {
    if (!selectedRoom) return;
    if (adults > maxAllowedGuests) {
      setAdults(Math.max(1, maxAllowedGuests));
    }
    if (childrenCount > remainingChildLimit) {
      setChildrenCount(Math.max(0, remainingChildLimit));
    }
  }, [adults, childrenCount, maxAllowedGuests, remainingChildLimit, selectedRoom]);

  // Pricing calculations
  const pricing = calculateRoomPrice(
    selectedRoom?.id ?? "",
    selectedRoom?.price ?? 0,
    nights,
    roomsCount,
    adults + childrenCount
  );
  const { roomTotal, additionalGuestTotal, taxes, grandTotal } = pricing;

  const handleBookingSubmit = () => {
    if (!checkIn || !checkOut || checkIn >= checkOut) {
      toast.error("Please select a valid check-in and check-out date");
      return;
    }
    if (!availabilityChecked || availabilityError || loadingRooms) {
      toast.error("Please wait for room availability to be checked");
      return;
    }
    if (!session?.user) {
      toast.error("Please sign in before making a booking");
      const currentUrl = `${window.location.pathname}${window.location.search}`;
      router.push(`/login?callbackUrl=${encodeURIComponent(currentUrl)}`);
      return;
    }
    if (!selectedRoom || selectedRoom.totalRooms < roomsCount) {
      toast.error(
        selectedRoom
          ? `Only ${selectedRoom.totalRooms} room(s) are available for these dates`
          : "No rooms are available for these dates"
      );
      return;
    }

    setSubmitting(true);
    sessionStorage.setItem(
      "kohinoor_pending_booking",
      JSON.stringify({
        roomId: selectedRoom.id,
        roomTitle: selectedRoom.title,
        roomImage: selectedRoom.image,
        roomPrice: selectedRoom.price,
        checkIn,
        checkOut,
        nights,
        roomsCount,
        adults,
        children: childrenCount,
      })
    );
    trackEvent("begin_checkout", selectedRoom.id);
    router.push("/book/payment");
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins selection:bg-neutral-900 selection:text-white">
      <Navbar />

      {/* Top Banner / Breadcrumb */}
      <div className="bg-white">
        <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between text-xs">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-1.5 text-neutral-600 hover:text-black transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Rooms</span>
          </Link>
          <div className="flex items-center gap-2 text-neutral-500">
            <ShieldCheck size={14} className="text-emerald-700" />
            <span>Official Hotel Direct Booking</span>
          </div>
        </div>
      </div>

      <main className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="mb-6 sm:mb-8">
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-500">
            Step 2: Confirm Your Stay
          </span>
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 mt-1">
            Complete Your Room Booking
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 mt-1">
            Select your dates and room category, then confirm with Pay at Hotel.
          </p>
        </div>

        {/* 2-Column Booking Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (8 cols): Stay Dates, Category & Physical Room Picker, Guest Details */}
          <div className="lg:col-span-8 space-y-6">
            {/* Box 1: Stay Dates & Guests Bar */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-neutral-200/80">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-800 mb-4 flex items-center gap-2">
                <Calendar size={16} />
                <span>Stay Dates & Occupancy</span>
              </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider mb-1">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    min={minDate}
                    value={checkIn}
                    onChange={(e) => {
                      const newCheckIn = e.target.value;
                      setCheckIn(newCheckIn);
                      if (newCheckIn && checkOut && newCheckIn >= checkOut) {
                        setCheckOut(format(addDays(new Date(`${newCheckIn}T00:00:00`), 1), "yyyy-MM-dd"));
                      }
                    }}
                    className="w-full text-sm py-2 px-3 bg-neutral-50/60 border border-neutral-200 rounded-xl focus:bg-white focus:border-black focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider mb-1">
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    min={checkIn || minDate}
                    value={checkOut}
                    onChange={(e) => {
                      setCheckOut(e.target.value);
                    }}
                    className="w-full text-sm py-2 px-3 bg-neutral-50/60 border border-neutral-200 rounded-xl focus:bg-white focus:border-black focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div className="relative">
                  <label htmlFor="booking-adults" className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider mb-1">
                    Adults (12+ yrs)
                  </label>
                  <select
                    id="booking-adults"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full text-sm py-2 px-3 bg-white border border-neutral-200 rounded-xl focus:border-black focus:ring-1 focus:ring-black outline-none transition-all cursor-pointer appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '1.5em' }}
                  >
                    {Array.from({ length: remainingGuestLimit }, (_, index) => index + 1).map((num) => (
                      <option key={num} value={num}>
                        {num} Adult{num > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <label className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider mb-1">
                    Children (below 12 yrs)
                  </label>
                  <select
                    value={childrenCount}
                    onChange={(e) => setChildrenCount(Number(e.target.value))}
                    className="w-full text-sm py-2 px-3 bg-white border border-neutral-200 rounded-xl focus:border-black focus:ring-1 focus:ring-black outline-none transition-all cursor-pointer appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '1.5em' }}
                  >
                    {Array.from({ length: remainingChildLimit + 1 }, (_, index) => index).map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Child" : "Children"}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <label className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider mb-1">
                    Number of Rooms
                  </label>
                  <select
                    value={roomsCount}
                    onChange={(e) => setRoomsCount(Number(e.target.value))}
                    className="w-full text-sm py-2 px-3 bg-white border border-neutral-200 rounded-xl focus:border-black focus:ring-1 focus:ring-black outline-none transition-all cursor-pointer appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '1.5em' }}
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num} Room{num > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Box 2: Selected Room */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-neutral-200/80">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-800 flex items-center gap-2">
                  <BedDouble size={16} />
                  <span>Selected Room</span>
                </h2>
                <Link
                  href="/rooms"
                  className="text-xs text-neutral-600 hover:text-black underline underline-offset-4 font-medium transition-colors"
                >
                  Change Category
                </Link>
              </div>

              {loadingRooms ? (
                <div className="p-4 sm:p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <div className="flex items-center gap-3.5 w-full">
                    <Skeleton className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl shrink-0" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-5 w-44" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                  </div>
                  <Skeleton className="h-8 w-24 shrink-0" />
                </div>
              ) : selectedRoom ? (
                <div>
                  {/* Clean Single Selected Room Card */}
                  <div className="p-4 sm:p-5 rounded-xl border border-neutral-200 bg-neutral-50/50 flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center justify-between">
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-neutral-200 shrink-0">
                        <Image
                          src={selectedRoom.image || "/room-deluxe.jpg"}
                          alt={selectedRoom.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase font-semibold tracking-wider text-neutral-500 block">
                          {selectedRoom.type}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-neutral-900 mt-0.5">
                          {selectedRoom.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs text-neutral-500 mt-1 leading-snug">
                          <span className="max-w-[150px]">{selectedRoom.bed}</span>
                          <span className="hidden sm:inline">•</span>
                          <span>{selectedRoom.size}</span>
                          <span>•</span>
                          <span>{selectedRoom.guests}</span>
                        </div>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-neutral-200 w-full sm:w-auto">
                      <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-medium">
                        Tariff Rate
                      </span>
                      <div className="flex items-baseline sm:justify-end gap-2 mt-0.5">
                        <div className="text-xl sm:text-2xl font-bold text-neutral-900 font-poppins">
                          ₹{selectedRoom.price}
                          <span className="text-xs font-normal text-neutral-500 ml-1">/night</span>
                        </div>
                      </div>
                      {selectedRoom.totalRooms > 0 && (
                        <span className="text-[11px] text-emerald-700 font-medium block mt-0.5">
                          {selectedRoom.totalRooms} room(s) available &middot; Pay at Hotel
                        </span>
                      )}
                    </div>
                  </div>

                  {selectedRoom.totalRooms < roomsCount && (
                    <p className="mt-3 text-sm text-red-700" role="status">
                      {selectedRoom.totalRooms === 0
                        ? "This room category is unavailable for your selected dates. Change your dates or choose another category."
                        : `Only ${selectedRoom.totalRooms} room(s) are available for these dates. Reduce the number of rooms or change your dates.`}
                    </p>
                  )}
                  {availabilityError && (
                    <p className="mt-3 text-sm text-red-700" role="alert">
                      We could not check availability. Please change your dates or try again before continuing.
                    </p>
                  )}
                </div>
              ) : (
                <div className="py-6 text-center text-sm text-neutral-500">
                  {availabilityChecked && (rooms.length === 0 || rooms.every((room) => room.totalRooms === 0))
                    ? "No rooms are available for these dates. Please choose different dates."
                    : "No room selected. Please go back to "}
                  {!(availabilityChecked && (rooms.length === 0 || rooms.every((room) => room.totalRooms === 0))) && (
                    <>
                      <Link href="/rooms" className="text-black font-semibold underline">
                        Rooms page
                      </Link>{" "}
                      to select a room.
                    </>
                  )}
                </div>
              )}
            </div>

          </div>

          {/* Right Column (4 cols): Sticky Order Summary & Direct Book Button */}
          <div className="lg:col-span-4 sticky top-6 space-y-4">
            <div ref={reservationSummaryRef} className="bg-white rounded-2xl p-6 border border-neutral-200/80">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-800 pb-3 border-b border-neutral-100">
                Reservation Summary
              </h3>

              {selectedRoom ? (
                <div className="mt-4 space-y-4">
                  {/* Room Thumbnail & Title */}
                  <div className="flex gap-3 items-center">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-neutral-100 shrink-0">
                      <Image
                        src={selectedRoom.image || "/room-deluxe.jpg"}
                        alt={selectedRoom.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-neutral-500">
                        {selectedRoom.type}
                      </span>
                      <h4 className="text-sm font-semibold text-neutral-900 leading-snug">
                        {selectedRoom.title}
                      </h4>
                    </div>
                  </div>

                  {/* Dates Breakdown */}
                  <div className="bg-neutral-50 p-3 rounded-lg text-xs space-y-1.5 text-neutral-600">
                    <div className="flex justify-between">
                      <span>Check-in:</span>
                      <span className="font-medium text-neutral-900">{checkIn || "Select date"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Check-out:</span>
                      <span className="font-medium text-neutral-900">{checkOut || "Select date"}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-neutral-200/60">
                      <span>Duration:</span>
                      <span className="font-semibold text-neutral-900">
                        {nights} Night{nights > 1 ? "s" : ""} • {roomsCount} Room{roomsCount > 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>

                  {/* Price Calculations */}
                  <div className="space-y-2 pt-2 border-t border-neutral-100 text-xs">
                    <div className="flex justify-between text-neutral-600">
                      <span>Room Fare (₹{selectedRoom.price} × {nights}N × {roomsCount}R):</span>
                      <span className="font-medium text-neutral-900">₹{roomTotal}</span>
                    </div>
                    {additionalGuestTotal > 0 && (
                      <div className="flex justify-between text-neutral-600">
                        <span>Extra guests (₹250 per guest per night):</span>
                        <span className="font-medium text-neutral-900">₹{additionalGuestTotal}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-neutral-600">
                      <span>{taxes > 0 ? "GST (5%):" : "GST:"}</span>
                      <span className="font-medium text-neutral-900">₹{taxes}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-neutral-200 text-sm font-bold text-neutral-900 font-poppins">
                      <span>Total Payable:</span>
                      <span className="text-lg">₹{grandTotal}</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleBookingSubmit}
                      disabled={submitting || loadingRooms || !availabilityChecked || availabilityError || selectedRoom.totalRooms < roomsCount}
                      className="w-full py-3 px-4 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-98 disabled:opacity-50"
                    >
                      {submitting ? (
                        <span>Processing Confirmation...</span>
                      ) : (
                        <>
                          <span>Continue to Payment</span>
                          <ArrowRight size={14} />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-[11px] text-neutral-500 text-center space-y-1">
                    <div className="flex items-center justify-center gap-1.5 text-neutral-600 font-medium">
                      <CheckCircle2 size={13} />
                      <span>Free cancellation more than 24 hours before check-in</span>
                    </div>
                    <div>Booking reference and voucher available in My Bookings</div>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center text-xs text-neutral-400">
                  Select a room category to view price breakdown.
                </div>
              )}
            </div>

            {/* Assistance Card */}
            <div className="bg-white rounded-2xl p-5 border border-neutral-200/80 text-xs text-neutral-600 space-y-2">
              <div className="font-semibold text-neutral-900 flex items-center gap-1.5">
                <Phone size={14} />
                <span>Need Phone Booking Help?</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Contact Hotel Kohinoor reception desk at Jai Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101:
              </p>
              <a
                href={`tel:${mobile.replace(/[^\d+]/g, "")}`}
                className="block text-center py-2.5 px-3 rounded-xl border border-neutral-200 bg-neutral-50/50 font-medium text-black hover:bg-neutral-100"
              >
                Call: {mobile}
              </a>
            </div>
          </div>
        </div>
      </main>

      {selectedRoom && !reservationSummaryVisible && (
        <div className="fixed inset-x-0 bottom-0 z-40 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
          <button
            type="button"
            onClick={handleBookingSubmit}
            disabled={submitting || loadingRooms || !availabilityChecked || availabilityError || selectedRoom.totalRooms < roomsCount}
            className="mx-auto flex w-[calc(100%-5rem)] items-center justify-center gap-2 rounded-xl bg-black px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_4px_12px_rgba(0,0,0,0.16)] transition-all active:scale-98 disabled:opacity-50"
          >
            <span>{submitting ? "Processing..." : "Continue to Payment"}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
}
