"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Users, MapPin, Search, ChevronDown, Check, Plus, Minus, X } from "lucide-react";
import { format, addDays, startOfToday } from "date-fns";
import { DateRange } from "react-day-picker";
import { DualCalendarDayPicker } from "./dual-calendar-day-picker";
import { SUPER_DELUXE_COVER_IMAGE } from "@/data/rooms-data";
import { useHotelSettings } from "@/lib/use-hotel-settings";

const roomOptions = [
  { id: "room-super-deluxe-ac", name: "Super Deluxe AC Room", price: "₹2,499 + GST", desc: "Breakfast • Tea/Coffee • Bath Kit" },
  { id: "room-deluxe-double-ac", name: "Deluxe Double AC Room", price: "₹1,799 + GST", desc: "Tea/Coffee • Bath Kit" },
  { id: "room-standard-double-ac", name: "Standard Double Bed AC", price: "₹1,499 + GST", desc: "AC + Geyser" },
  { id: "room-standard-single-ac", name: "Standard Single Bed AC", price: "₹1,199 + GST", desc: "AC + Geyser" },
  { id: "room-double-bed-non-ac", name: "Double Bed Non-AC (Cooler)", price: "₹999", desc: "Air Cooler" },
  { id: "room-single-bed-non-ac", name: "Single Bed Non-AC (Cooler)", price: "₹599", desc: "Economy • Air Cooler" },
];

export function Hero() {
  const router = useRouter();
  const { whatsappNumber } = useHotelSettings();
  const [roomType, setRoomType] = React.useState(roomOptions[0].id);
  const [selectedRange, setSelectedRange] = React.useState<DateRange>();

  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const today = startOfToday();
      setSelectedRange((range) => range ?? { from: today, to: addDays(today, 1) });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Guests breakdown state
  const [adults, setAdults] = React.useState(2);
  const [children, setChildren] = React.useState(0);
  const [roomsCount, setRoomsCount] = React.useState(1);

  // Dropdowns state
  const [isRoomDropdownOpen, setIsRoomDropdownOpen] = React.useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = React.useState(false);
  const [isGuestsDropdownOpen, setIsGuestsDropdownOpen] = React.useState(false);
  const [isFixedTop, setIsFixedTop] = React.useState(false);

  const [openUpward, setOpenUpward] = React.useState(true);

  const heroPlaceholderRef = React.useRef<HTMLDivElement>(null);
  const searchBarContainerRef = React.useRef<HTMLDivElement>(null);
  const roomDropdownRef = React.useRef<HTMLDivElement>(null);
  const calendarDropdownRef = React.useRef<HTMLDivElement>(null);
  const guestsDropdownRef = React.useRef<HTMLDivElement>(null);

  // Check available viewport space to open dropdowns downwards or upwards
  const updateDropdownPlacement = React.useCallback(() => {
    if (searchBarContainerRef.current) {
      const rect = searchBarContainerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      // An average dropdown is around 320-380px tall. If space below is less than 360px and space above is bigger, open upwards.
      // Especially when fixed at top (rect.top <= 50), space below is huge, so it MUST open downwards!
      if (spaceBelow >= 360 || spaceBelow >= spaceAbove) {
        setOpenUpward(false);
      } else {
        setOpenUpward(true);
      }
    }
  }, []);

  // Accurate window scroll listener: on desktop screens (>= 768px), when hero search bar reaches window top, fix it to top of screen
  React.useEffect(() => {
    const handleScroll = () => {
      // Only apply top sticky/fixed behavior on desktop devices (width >= 768px)
      if (window.innerWidth < 768) {
        setIsFixedTop(false);
        updateDropdownPlacement();
        return;
      }

      if (heroPlaceholderRef.current) {
        const rect = heroPlaceholderRef.current.getBoundingClientRect();
        // If placeholder has scrolled up past the top of the window
        setIsFixedTop(rect.top <= 12);
      }
      updateDropdownPlacement();
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [updateDropdownPlacement]);

  // Close dropdowns on outside click
  React.useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (roomDropdownRef.current && !roomDropdownRef.current.contains(e.target as Node)) {
        setIsRoomDropdownOpen(false);
      }
      if (calendarDropdownRef.current && !calendarDropdownRef.current.contains(e.target as Node)) {
        setIsCalendarOpen(false);
      }
      if (guestsDropdownRef.current && !guestsDropdownRef.current.contains(e.target as Node)) {
        setIsGuestsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleCheckAvailability = () => {
    setIsRoomDropdownOpen(false);
    setIsCalendarOpen(false);
    setIsGuestsDropdownOpen(false);
    const params = new URLSearchParams({
      room: roomType,
      checkIn: checkInFormatted,
      checkOut: checkOutFormatted,
      adults: String(adults),
      children: String(children),
      rooms: String(roomsCount),
    });
    router.push(`/book?${params}`);
  };

  const selectedRoomObj = roomOptions.find((r) => r.id === roomType) || roomOptions[0];

  const guestsSummary = `${adults} Adult${adults > 1 ? "s" : ""}${
    children > 0 ? `, ${children} Child` : ""
  } • ${roomsCount} Room`;

  const checkInFormatted = selectedRange?.from ? format(selectedRange.from, "yyyy-MM-dd") : "";
  const checkOutFormatted = selectedRange?.to ? format(selectedRange.to, "yyyy-MM-dd") : "";
  const bookingEnquiry = [
    "Hi Hotel Kohinoor, I'd like to enquire about a room booking.",
    "",
    `Room type: ${selectedRoomObj.name}`,
    `Check-in: ${checkInFormatted || "To be confirmed"}`,
    `Check-out: ${checkOutFormatted || "To be confirmed"}`,
    `Guests: ${adults} adult(s)${children > 0 ? `, ${children} child(ren)` : ""}`,
    `Rooms: ${roomsCount}`,
    "",
    "Please confirm availability and the total price. Thank you!",
  ].join("\n");

  return (
    <>
      <section className="relative min-h-[clamp(29rem,68svh,36rem)] sm:min-h-[clamp(26rem,62svh,39rem)] flex flex-col justify-between gap-6 pt-8 pb-6 sm:pt-12 sm:pb-10 px-4 sm:px-6 lg:px-8 overflow-visible">
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#805234]">
          <Image
            src={SUPER_DELUXE_COVER_IMAGE}
            alt=""
            fill
            sizes="100vw"
            fetchPriority="high"
            loading="eager"
            className="object-cover object-[29%_center] sm:object-center"
          />
        </div>

        <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

        {/* Hero Center Title */}
        <div className="relative z-10 max-w-4xl mx-auto w-full text-center my-auto flex flex-col items-center justify-center gap-2.5">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -inset-y-10 sm:-inset-x-6 bg-[radial-gradient(ellipse_at_center,rgba(30,20,14,0.24)_0%,rgba(30,20,14,0.12)_46%,transparent_68%)]" />
          <h1
            className="relative text-balance font-poppins text-[clamp(1.95rem,4.2vw,3.9rem)] leading-[1.12] font-semibold tracking-tight text-white [text-shadow:0_2px_10px_rgba(20,12,8,0.7)]"
          >
            A Comfortable Stay in Bhabua at Hotel Kohinoor
          </h1>
        </div>

        {/* Placeholder element to preserve layout height in Hero when bar becomes fixed on desktop */}
        <div ref={heroPlaceholderRef} className="w-full max-w-5xl mx-auto flex items-center justify-center my-2 sm:my-0">
          {/* Floating Quick Booking Bar in Hero - transforms smoothly to fixed when scrolled to top on desktop */}
          <div
            ref={searchBarContainerRef}
            className={`max-w-[1440px] 2xl:max-w-8xl mx-auto w-full flex justify-center transition-all ${
              isFixedTop
                ? "md:fixed md:top-3 md:left-0 md:right-0 md:z-50 md:pointer-events-auto md:px-6 lg:px-8"
                : "relative z-30 px-0"
            }`}
          >
            <div
              className={`relative w-full max-w-5xl rounded-2xl border border-amber-950/10 p-2.5 sm:p-3 transition-all duration-300 ${
                isFixedTop
                  ? "bg-[#fffdf9]/95 backdrop-blur-md shadow-lg"
                  : "bg-[#fffdf9] shadow-lg shadow-black/10"
              }`}
            >
            {/* Responsive Layout */}
            <div className="flex flex-col md:flex-row md:items-center divide-y md:divide-y-0 md:divide-x divide-neutral-200/80">
              
              {/* 1. Custom Room Type */}
              <div ref={roomDropdownRef} className="relative min-w-0 flex-1">
                <div
                  onClick={() => {
                    setIsRoomDropdownOpen(!isRoomDropdownOpen);
                    setIsCalendarOpen(false);
                    setIsGuestsDropdownOpen(false);
                  }}
                  className="flex items-center justify-between gap-2 px-4 py-2.5 text-left rounded-2xl md:rounded-none transition-colors cursor-pointer hover:bg-neutral-50/70 md:hover:bg-transparent"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <MapPin className="text-amber-800 shrink-0" size={20} />
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-wider font-semibold text-neutral-600">
                        Room Type
                      </span>
                      <div className="text-sm font-medium text-neutral-900 truncate">
                        {selectedRoomObj.name}
                      </div>
                    </div>
                  </div>
                  <ChevronDown size={16} className={`text-neutral-400 transition-transform ${isRoomDropdownOpen ? "rotate-180" : ""}`} />
                </div>

                {/* Room Popover / Mobile Bottom Sheet */}
                <AnimatePresence>
                  {isRoomDropdownOpen && (
                    <div
                      className="fixed sm:absolute inset-0 sm:inset-auto sm:left-0 sm:top-full sm:mt-2 z-50 flex items-end sm:items-start justify-center bg-black/50 sm:bg-transparent backdrop-blur-xs sm:backdrop-blur-none p-0"
                    >
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                        className="bg-white rounded-2xl border border-neutral-200/90 shadow-xl p-3 w-full sm:w-[340px] text-left max-h-[360px] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-neutral-100">
                          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                            Select Accommodation
                          </span>
                          <button
                            onClick={() => setIsRoomDropdownOpen(false)}
                            className="sm:hidden p-1 text-neutral-400 hover:text-black"
                          >
                            <X size={18} />
                          </button>
                        </div>
                        <div className="space-y-1">
                          {roomOptions.map((room) => {
                            const isSelected = room.id === roomType;
                            return (
                              <div
                                key={room.id}
                                onClick={() => {
                                  setRoomType(room.id);
                                  setIsRoomDropdownOpen(false);
                                }}
                                className={`p-3 rounded-xl flex items-center justify-between cursor-pointer transition-colors ${
                                  isSelected ? "bg-neutral-100 text-neutral-900 font-medium" : "hover:bg-neutral-50 text-neutral-700"
                                }`}
                              >
                                <div>
                                  <div className="text-xs sm:text-sm font-medium">{room.name}</div>
                                  <div className="text-[11px] text-neutral-500 font-light">{room.desc}</div>
                                </div>
                                <div className="text-right shrink-0">
                                  <span className="text-xs font-semibold text-neutral-900 block">{room.price}</span>
                                  {isSelected && <Check size={14} className="text-black ml-auto mt-0.5" />}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* 2. Combined Dates (Powered by react-day-picker & date-fns) */}
              <div
                onClick={() => {
                  setIsCalendarOpen(!isCalendarOpen);
                  setIsRoomDropdownOpen(false);
                  setIsGuestsDropdownOpen(false);
                }}
                className="min-w-0 flex-1 flex items-center gap-3.5 px-4 lg:px-6 py-2.5 text-left rounded-2xl md:rounded-none transition-colors cursor-pointer hover:bg-neutral-50/70 md:hover:bg-transparent"
              >
                <Calendar className="text-amber-800 shrink-0" size={20} />
                <div className="min-w-0 w-full select-none">
                  <span className="block text-[10px] uppercase tracking-wider font-semibold text-neutral-600">
                    Check-In — Check-Out
                  </span>
                  <div className="text-sm font-medium text-neutral-900 truncate">
                    {selectedRange?.from && selectedRange?.to ? (
                      <span>
                        {format(selectedRange.from, "dd MMM")} — {format(selectedRange.to, "dd MMM")}
                      </span>
                    ) : selectedRange?.from ? (
                      <span>{format(selectedRange.from, "dd MMM")} — Choose checkout</span>
                    ) : (
                      <span className="text-neutral-400">Select dates</span>
                    )}
                  </div>
                </div>
              </div>

              {/* 3. Custom Guests & Rooms Selector */}
              <div ref={guestsDropdownRef} className="relative min-w-0 flex-1">
                <div
                  onClick={() => {
                    setIsGuestsDropdownOpen(!isGuestsDropdownOpen);
                    setIsRoomDropdownOpen(false);
                    setIsCalendarOpen(false);
                  }}
                  className="flex items-center justify-between gap-3 px-4 lg:px-6 py-2.5 text-left rounded-2xl md:rounded-none transition-colors cursor-pointer hover:bg-neutral-50/70 md:hover:bg-transparent"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Users className="text-amber-800 shrink-0" size={20} />
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-wider font-semibold text-neutral-600">
                        Guests & Rooms
                      </span>
                      <div className="text-sm font-medium text-neutral-900 truncate">
                        {guestsSummary}
                      </div>
                    </div>
                  </div>
                  <ChevronDown size={16} className={`text-neutral-400 transition-transform ${isGuestsDropdownOpen ? "rotate-180" : ""}`} />
                </div>

                {/* Guests Popover / Mobile Bottom Sheet */}
                <AnimatePresence>
                  {isGuestsDropdownOpen && (
                    <div
                      className="fixed sm:absolute inset-0 sm:inset-auto sm:right-0 sm:top-full sm:mt-2 z-50 flex items-end sm:items-start justify-center bg-black/50 sm:bg-transparent backdrop-blur-xs sm:backdrop-blur-none p-0"
                    >
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                        className="bg-white rounded-2xl border border-neutral-200/90 shadow-xl p-5 w-full sm:w-[320px] text-left max-h-[80vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-between pb-2 mb-3 border-b border-neutral-100">
                          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                            Guests & Rooms
                          </span>
                          <button
                            onClick={() => setIsGuestsDropdownOpen(false)}
                            className="sm:hidden p-1 text-neutral-400 hover:text-black"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <div className="space-y-4 text-xs">
                          {/* Adults */}
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="font-medium text-neutral-900 block text-sm">Adults</span>
                              <span className="text-neutral-400 font-light">Age 13 or above</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setAdults(Math.max(1, adults - 1))}
                                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors disabled:opacity-40"
                                disabled={adults <= 1}
                              >
                                <Minus size={14} />
                              </button>
                              <span className="font-semibold text-sm w-4 text-center">{adults}</span>
                              <button
                                type="button"
                                onClick={() => setAdults(Math.min(6, adults + 1))}
                                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                          </div>

                          {/* Children */}
                          <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                            <div>
                              <span className="font-medium text-neutral-900 block text-sm">Children</span>
                              <span className="text-neutral-400 font-light">Ages 0 to 12</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setChildren(Math.max(0, children - 1))}
                                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors disabled:opacity-40"
                                disabled={children <= 0}
                              >
                                <Minus size={14} />
                              </button>
                              <span className="font-semibold text-sm w-4 text-center">{children}</span>
                              <button
                                type="button"
                                onClick={() => setChildren(Math.min(4, children + 1))}
                                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                          </div>

                          {/* Rooms */}
                          <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                            <div>
                              <span className="font-medium text-neutral-900 block text-sm">Rooms</span>
                              <span className="text-neutral-400 font-light">Number of rooms</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setRoomsCount(Math.max(1, roomsCount - 1))}
                                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors disabled:opacity-40"
                                disabled={roomsCount <= 1}
                              >
                                <Minus size={14} />
                              </button>
                              <span className="font-semibold text-sm w-4 text-center">{roomsCount}</span>
                              <button
                                type="button"
                                onClick={() => setRoomsCount(Math.min(5, roomsCount + 1))}
                                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsGuestsDropdownOpen(false)}
                          className="w-full mt-5 py-3 rounded-full bg-black text-white font-medium text-xs hover:bg-neutral-800 transition-all cursor-pointer"
                        >
                          Done
                        </button>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Check Availability Trigger Button */}
              <div className="pt-2 md:pt-0 md:pl-2">
                <button
                  onClick={handleCheckAvailability}
                  className="w-full md:w-auto flex items-center justify-center gap-2.5 px-5 lg:px-8 py-3.5 rounded-lg bg-black text-white hover:bg-neutral-800 font-medium text-sm tracking-wide transition-all shadow-md active:scale-95 group cursor-pointer"
                >
                  <Search size={18} className="group-hover:scale-110 transition-transform" />
                  <span>Check Availability</span>
                </button>
              </div>
            </div>

            {/* Production DayPicker (react-day-picker + date-fns) */}
            <div ref={calendarDropdownRef}>
              <DualCalendarDayPicker
                isOpen={isCalendarOpen}
                onClose={() => setIsCalendarOpen(false)}
                selectedRange={selectedRange}
                onSelectRange={setSelectedRange}
                openUpward={openUpward}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
    <a
      href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(bookingEnquiry)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hotel Kohinoor on WhatsApp"
      className="whatsapp-button fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#128c4a] text-white shadow-lg transition-colors hover:bg-[#08783e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08783e] sm:right-6 sm:bottom-6"
    >
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </a>
    </>
  );
}
