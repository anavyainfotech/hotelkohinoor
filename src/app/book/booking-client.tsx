"use client";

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
  KeyRound,
} from "lucide-react";
import { format, addDays, startOfToday } from "date-fns";
import { toast } from "sonner";
import { RoomItem } from "@/lib/db";

// Exact Room Number mappings based on Hotel's real physical rooms
const CATEGORY_ROOM_NUMBERS: Record<string, string[]> = {
  "room-super-deluxe-ac": ["Room 112"],
  "room-deluxe-double-ac": ["Room 101", "Room 109", "Room 110", "Room 111"],
  "room-standard-double-ac": ["Room 113", "Room 114", "Room 204", "Room 208"],
  "room-standard-single-ac": ["Room 103", "Room 115", "Room 207"],
  "room-double-bed-non-ac": ["Room 102", "Room 104", "Room 108", "Room 205", "Room 210"],
  "room-single-bed-non-ac": ["Room 105", "Room 106", "Room 107", "Room 203", "Room 209"],
  "room-group-hall-room": ["Hall 201 + Room 202 (Combined Floor)"],
  "room-driver-staff": ["Room 206"],
  "room-banquet-marriage-hall": ["Rooftop / Upper Floor Event Hall"],
};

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
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const [rooms, setRooms] = React.useState<RoomItem[]>(initialRooms);
  const [loadingRooms, setLoadingRooms] = React.useState(false);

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
    return list.find(
      (r) =>
        r.id.toLowerCase() === lowerParam ||
        r.slug.toLowerCase() === lowerParam ||
        r.slug.toLowerCase().includes(lowerParam) ||
        lowerParam.includes(r.slug.toLowerCase()) ||
        r.title.toLowerCase().includes(lowerParam)
    );
  }, []);

  // Selected room category and preferred physical room number
  const [selectedRoom, setSelectedRoom] = React.useState<RoomItem | null>(null);
  const [preferredRoomNumber, setPreferredRoomNumber] = React.useState<string>("");

  const reservationSummaryRef = React.useRef<HTMLDivElement>(null);
  const [reservationSummaryVisible, setReservationSummaryVisible] = React.useState(false);

  // Guest details form
  const [submitting, setSubmitting] = React.useState(false);

  // On mount: set initial selectedRoom from initialRooms + URL param, or fallback to /api/rooms
  React.useEffect(() => {
    const selectFromList = (list: RoomItem[]) => {
      if (list.length === 0) return;
      const paramRoom = searchParams.get("room");
      let matched: RoomItem | undefined;
      if (paramRoom) {
        matched = matchRoomByParam(list, paramRoom);
      }
      const toSelect = matched ?? list[0];
      setSelectedRoom(toSelect);
      const nums = CATEGORY_ROOM_NUMBERS[toSelect.id] || [];
      setPreferredRoomNumber(nums[0] || "");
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

    const paramCheckIn = searchParams.get("checkIn");
    const paramCheckOut = searchParams.get("checkOut");
    const paramAdults = searchParams.get("adults");
    const paramChildren = searchParams.get("children");
    const paramRooms = searchParams.get("rooms");

    setCheckIn(paramCheckIn || todayStr);
    setCheckOut(paramCheckOut || nextDayStr);
    if (paramAdults) setAdults(Number(paramAdults) || 2);
    if (paramChildren) setChildrenCount(Number(paramChildren) || 0);
    if (paramRooms) setRoomsCount(Number(paramRooms) || 1);
  }, [searchParams]);

  // Fetch rooms ONLY when user manually changes dates (not on initial load if initialRooms exist)
  const fetchRoomsForDates = React.useCallback(
    (ci: string, co: string) => {
      setLoadingRooms(true);
      fetch(`/api/rooms?checkIn=${encodeURIComponent(ci)}&checkOut=${encodeURIComponent(co)}`)
        .then((res) => res.json())
        .then((data) => {
          const fetchedRooms: RoomItem[] = data.rooms || [];
          setRooms(fetchedRooms);
          // Keep the currently selected room if it's still available, otherwise auto-select first
          setSelectedRoom((prev) => {
            const paramRoom = searchParams.get("room");
            if (paramRoom) {
              const matched = matchRoomByParam(fetchedRooms, paramRoom);
              if (matched) {
                const nums = CATEGORY_ROOM_NUMBERS[matched.id] || [];
                setPreferredRoomNumber(nums[0] || "");
                return matched;
              }
            }
            if (prev) {
              const stillAvailable = fetchedRooms.find((r) => r.id === prev.id);
              if (stillAvailable) return stillAvailable;
            }
            const first = fetchedRooms[0];
            if (first) {
              const nums = CATEGORY_ROOM_NUMBERS[first.id] || [];
              setPreferredRoomNumber(nums[0] || "");
              return first;
            }
            return null;
          });
        })
        .catch(() => toast.error("Could not load rooms list"))
        .finally(() => setLoadingRooms(false));
    },
    [searchParams, matchRoomByParam]
  );

  // If no initialRooms (e.g., DB error at SSR), do an initial fetch
  React.useEffect(() => {
    if (initialRooms.length === 0 && checkIn && checkOut) {
      fetchRoomsForDates(checkIn, checkOut);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkIn, checkOut]); // only when dates resolve from empty string

  // When room category changes, reset preferred physical room number
  const handleRoomSelect = (room: RoomItem) => {
    setSelectedRoom(room);
    const roomNums = CATEGORY_ROOM_NUMBERS[room.id] || [];
    if (roomNums.length > 0) {
      setPreferredRoomNumber(roomNums[0]);
    } else {
      setPreferredRoomNumber("");
    }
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
    const match = selectedRoom.guests.match(/(\d+)(?:-(\d+))?\s*Guests?/i);
    return match ? Number(match[2] || match[1]) : 1;
  }, [selectedRoom]);

  const maxAllowedGuests = maxGuestsPerRoom * roomsCount;
  const remainingGuestLimit = Math.max(maxAllowedGuests - childrenCount, 1);
  const remainingChildLimit = Math.max(maxAllowedGuests - adults, 0);

  React.useEffect(() => {
    if (adults > maxAllowedGuests) {
      setAdults(Math.max(1, maxAllowedGuests));
    }
    if (childrenCount > remainingChildLimit) {
      setChildrenCount(Math.max(0, remainingChildLimit));
    }
  }, [adults, childrenCount, maxAllowedGuests, remainingChildLimit]);

  // Pricing calculations
  const roomTotal = selectedRoom ? selectedRoom.price * nights * roomsCount : 0;
  const taxes = Math.round(roomTotal * 0.12);
  const grandTotal = roomTotal + taxes;

  const handleBookingSubmit = () => {
    if (!session?.user) {
      toast.error("Please sign in before making a booking");
      const currentUrl = `${window.location.pathname}${window.location.search}`;
      router.push(`/login?callbackUrl=${encodeURIComponent(currentUrl)}`);
      return;
    }
    if (!selectedRoom) {
      toast.error("Please select a room category");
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
        preferredRoomNumber,
      })
    );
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
            Select dates, choose your preferred room number, and confirm with Pay at Hotel.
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
                      if (newCheckIn && checkOut && newCheckIn < checkOut) {
                        fetchRoomsForDates(newCheckIn, checkOut);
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
                      const newCheckOut = e.target.value;
                      setCheckOut(newCheckOut);
                      if (checkIn && newCheckOut && checkIn < newCheckOut) {
                        fetchRoomsForDates(checkIn, newCheckOut);
                      }
                    }}
                    className="w-full text-sm py-2 px-3 bg-neutral-50/60 border border-neutral-200 rounded-xl focus:bg-white focus:border-black focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider mb-1">
                    Adults (12+ yrs)
                  </label>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full text-sm py-2 px-3 bg-neutral-50/60 border border-neutral-200 rounded-xl focus:bg-white focus:border-black focus:outline-none transition-colors"
                  >
                    {Array.from({ length: remainingGuestLimit }, (_, index) => index + 1).map((num) => (
                      <option key={num} value={num}>
                        {num} Adult{num > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider mb-1">
                    Children (below 12 yrs)
                  </label>
                  <select
                    value={childrenCount}
                    onChange={(e) => setChildrenCount(Number(e.target.value))}
                    className="w-full text-sm py-2 px-3 bg-neutral-50/60 border border-neutral-200 rounded-xl focus:bg-white focus:border-black focus:outline-none transition-colors"
                  >
                    {Array.from({ length: remainingChildLimit + 1 }, (_, index) => index).map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Child" : "Children"}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider mb-1">
                    Number of Rooms
                  </label>
                  <select
                    value={roomsCount}
                    onChange={(e) => setRoomsCount(Number(e.target.value))}
                    className="w-full text-sm py-2 px-3 bg-neutral-50/60 border border-neutral-200 rounded-xl focus:bg-white focus:border-black focus:outline-none transition-colors"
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

            {/* Box 2: Selected Room & Physical Room Number Picker */}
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
                        <span className="text-sm text-neutral-400 line-through">
                          ₹{Math.round(selectedRoom.price * 1.3)}
                        </span>
                        <div className="text-xl sm:text-2xl font-bold text-neutral-900 font-poppins">
                          ₹{selectedRoom.price}
                          <span className="text-xs font-normal text-neutral-500 ml-1">/night</span>
                        </div>
                      </div>
                      <span className="text-[11px] text-emerald-700 font-medium block mt-0.5">
                        Free Cancellation • Pay at Hotel
                      </span>
                    </div>
                  </div>

                  {/* Physical Room Number Selection for this specific category */}
                  <div className="mt-5 pt-4 border-t border-neutral-100">
                    <div className="flex items-center gap-2 mb-1.5">
                      <KeyRound size={16} className="text-neutral-800" />
                      <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                        Room Preference
                      </h3>
                    </div>
                    <p className="text-xs text-neutral-500 mb-3">
                      Select a preferred room number. Final room assignment remains subject to availability at check-in:
                    </p>

                    <div className="flex flex-wrap gap-2.5">
                      {(CATEGORY_ROOM_NUMBERS[selectedRoom.id] || ["Room Assigned at Check-in"]).map(
                        (roomNum, idx) => {
                          const isBooked = selectedRoom.totalRooms <= 0 || idx >= selectedRoom.totalRooms;
                          const isChosen = !isBooked && preferredRoomNumber === roomNum;
                          return (
                            <button
                              key={roomNum}
                              type="button"
                              disabled={isBooked}
                              onClick={() => !isBooked && setPreferredRoomNumber(roomNum)}
                              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 border ${
                                isBooked
                                  ? "bg-neutral-100 text-neutral-400 border-neutral-200 opacity-50 cursor-not-allowed line-through"
                                  : isChosen
                                  ? "bg-black text-white border-black scale-102 cursor-pointer"
                                  : "bg-white text-neutral-800 border-neutral-200 hover:border-black cursor-pointer"
                              }`}
                            >
                              <CheckCircle2
                                size={13}
                                className={
                                  isBooked
                                    ? "text-neutral-300"
                                    : isChosen
                                    ? "text-emerald-400"
                                    : "text-neutral-300"
                                }
                              />
                              <span>{roomNum}</span>
                              {isBooked && <span className="no-underline text-[10px] font-normal">(Booked)</span>}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-6 text-center text-sm text-neutral-500">
                  No room selected. Please go back to{" "}
                  <Link href="/rooms" className="text-black font-semibold underline">
                    Rooms page
                  </Link>{" "}
                  to select a room.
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
                      {preferredRoomNumber && (
                        <span className="inline-block mt-0.5 text-[11px] font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                          {preferredRoomNumber}
                        </span>
                      )}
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
                      <span>
                        Room Fare (₹{selectedRoom.price} × {nights}N × {roomsCount}R):
                      </span>
                      <span className="font-medium text-neutral-900">₹{roomTotal}</span>
                    </div>
                    <div className="flex justify-between text-neutral-600">
                      <span>Taxes & GST (12%):</span>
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
                      disabled={submitting}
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
                    <div className="flex items-center justify-center gap-1.5 text-emerald-700 font-medium">
                      <CheckCircle2 size={13} />
                      <span>Zero Cancellation Fee before 24 Hours</span>
                    </div>
                    <div>Instant SMS & Booking Pass on My Bookings</div>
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
                Contact Hotel Kohinoor reception desk at Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101:
              </p>
              <a
                href="tel:06189223608"
                className="block text-center py-2.5 px-3 rounded-xl border border-neutral-200 bg-neutral-50/50 font-medium text-black hover:bg-neutral-100"
              >
                Call: 06189-223608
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
            disabled={submitting}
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
