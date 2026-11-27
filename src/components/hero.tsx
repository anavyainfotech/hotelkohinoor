"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Users, MapPin, Search, ChevronDown, Check, Plus, Minus, X } from "lucide-react";
import { format, addDays, startOfToday } from "date-fns";
import { DateRange } from "react-day-picker";
import { BookingModal, BookingData } from "./booking-modal";
import { DualCalendarDayPicker } from "./dual-calendar-day-picker";

const roomOptions = [
  { id: "Super Deluxe AC Room", name: "Super Deluxe AC Room", price: "₹1,999", desc: "Room 112 • King Bed + Sofa • Geyser" },
  { id: "Deluxe Double AC Room", name: "Deluxe Double AC Room", price: "₹1,499", desc: "Rooms 101, 109-111 • AC + Geyser" },
  { id: "Standard Double Bed AC", name: "Standard Double Bed AC", price: "₹1,199", desc: "Rooms 113, 114, 204, 208 • AC Double" },
  { id: "Standard Single Bed AC", name: "Standard Single Bed AC", price: "₹899", desc: "Rooms 103, 115, 207 • Single AC" },
  { id: "Double Bed Non-AC (Cooler)", name: "Double Bed Non-AC (Cooler)", price: "₹799", desc: "Rooms 102, 104, 108, 205, 210" },
  { id: "Single Bed Non-AC (Cooler)", name: "Single Bed Non-AC (Cooler)", price: "₹499", desc: "Rooms 105-107, 203, 209 • Economy" },
  { id: "Group Hall + Room (20 Person)", name: "Group Hall + Room (20 Person)", price: "₹3,499", desc: "Units 201 & 202 • 20 Guests" },
  { id: "Staff Room", name: "Staff Room", price: "₹400", desc: "Room 206 • 2nd Floor Staff Stay" },
  { id: "Rooftop Banquet & Marriage Hall", name: "Rooftop Banquet & Marriage Hall", price: "₹15,000", desc: "Upper Floor Event Venue • 50-250 Guests" },
];

export function Hero() {
  const [roomType, setRoomType] = React.useState("Super Deluxe AC Room");
  const videoRef = React.useRef<HTMLVideoElement>(null);

  // Set slow playback speed for background video
  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.4;
    }
  }, []);

  // Date Range state with react-day-picker / date-fns
  const [selectedRange, setSelectedRange] = React.useState<DateRange | undefined>(() => {
    const today = startOfToday();
    return {
      from: today,
      to: addDays(today, 1),
    };
  });

  // Guests breakdown state
  const [adults, setAdults] = React.useState(2);
  const [children, setChildren] = React.useState(0);
  const [roomsCount, setRoomsCount] = React.useState(1);

  // Dropdowns state
  const [isRoomDropdownOpen, setIsRoomDropdownOpen] = React.useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = React.useState(false);
  const [isGuestsDropdownOpen, setIsGuestsDropdownOpen] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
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
    window.location.href = `/book?room=${roomType}&checkIn=${checkInFormatted}&checkOut=${checkOutFormatted}&adults=${adults}&children=${children}&rooms=${roomsCount}`;
  };

  const selectedRoomObj = roomOptions.find((r) => r.id === roomType) || roomOptions[0];

  const guestsSummary = `${adults} Adult${adults > 1 ? "s" : ""}${
    children > 0 ? `, ${children} Child` : ""
  } • ${roomsCount} Room`;

  const checkInFormatted = selectedRange?.from ? format(selectedRange.from, "yyyy-MM-dd") : "";
  const checkOutFormatted = selectedRange?.to ? format(selectedRange.to, "yyyy-MM-dd") : "";

  const bookingData: BookingData = {
    roomType,
    checkIn: checkInFormatted,
    checkOut: checkOutFormatted,
    guests: guestsSummary,
    roomsCount,
  };

  return (
    <>
      <section className="relative h-[85vh] sm:h-[80vh] flex flex-col justify-between pt-16 sm:pt-20 pb-6 sm:pb-14 lg:pb-20 px-4 sm:px-6 lg:px-8 overflow-visible">
        {/* Background Video with Fallback Poster */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster="/hero-hotel.jpg"
            className="w-full h-full object-cover object-center scale-105"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        </div>

        {/* Hero Center Title */}
        <div className="relative z-10 max-w-4xl mx-auto w-full text-center my-auto flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white drop-shadow-md"
          >
            Modern Luxury in the Heart of Bhabua
          </motion.h1>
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className={`relative w-full max-w-5xl rounded-2xl p-2.5 sm:p-3 transition-all duration-300 ${
                isFixedTop
                  ? "bg-white/95 backdrop-blur-md shadow-lg ring-1 ring-black/5"
                  : "bg-white"
              }`}
            >
            {/* Responsive Layout */}
            <div className="flex flex-col md:flex-row md:items-center divide-y md:divide-y-0 md:divide-x divide-neutral-200/80">
              
              {/* 1. Custom Room Type */}
              <div ref={roomDropdownRef} className="relative flex-1">
                <div
                  onClick={() => {
                    setIsRoomDropdownOpen(!isRoomDropdownOpen);
                    setIsCalendarOpen(false);
                    setIsGuestsDropdownOpen(false);
                  }}
                  className="flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5 text-left rounded-2xl md:rounded-none transition-colors cursor-pointer hover:bg-neutral-50/70 md:hover:bg-transparent"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <MapPin className="text-amber-500 shrink-0" size={20} />
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-wider font-semibold text-neutral-400">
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
                className="flex-1 flex items-center gap-3.5 px-4 sm:px-6 py-2.5 text-left rounded-2xl md:rounded-none transition-colors cursor-pointer hover:bg-neutral-50/70 md:hover:bg-transparent"
              >
                <Calendar className="text-amber-500 shrink-0" size={20} />
                <div className="min-w-0 w-full select-none">
                  <span className="block text-[10px] uppercase tracking-wider font-semibold text-neutral-400">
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
              <div ref={guestsDropdownRef} className="relative flex-1">
                <div
                  onClick={() => {
                    setIsGuestsDropdownOpen(!isGuestsDropdownOpen);
                    setIsRoomDropdownOpen(false);
                    setIsCalendarOpen(false);
                  }}
                  className="flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5 text-left rounded-2xl md:rounded-none transition-colors cursor-pointer hover:bg-neutral-50/70 md:hover:bg-transparent"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Users className="text-amber-500 shrink-0" size={20} />
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-wider font-semibold text-neutral-400">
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
                  className="w-full md:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-lg bg-black text-white hover:bg-neutral-800 font-medium text-sm tracking-wide transition-all shadow-md active:scale-95 group cursor-pointer"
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
          </motion.div>
        </div>
      </div>
    </section>

      {/* Interactive Booking & Confirmation Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        bookingData={bookingData}
      />
    </>
  );
}
