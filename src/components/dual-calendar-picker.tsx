"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, X, Calendar as CalendarIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DualCalendarPickerProps {
  checkIn: string;
  checkOut: string;
  onSelectRange: (checkIn: string, checkOut: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function DualCalendarPicker({
  checkIn,
  checkOut,
  onSelectRange,
  isOpen,
  onClose,
}: DualCalendarPickerProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const [currentYear, setCurrentYear] = React.useState(2026);
  const [currentMonth, setCurrentMonth] = React.useState(10); // November
  const [todayStr, setTodayStr] = React.useState("2026-11-11");
  const [hoveredDate, setHoveredDate] = React.useState<string | null>(null);

  React.useEffect(() => {
    const now = new Date();
    setTodayStr(now.toISOString().split("T")[0]);
    if (checkIn) {
      const d = new Date(checkIn);
      setCurrentYear(d.getFullYear());
      setCurrentMonth(d.getMonth());
    } else {
      setCurrentYear(now.getFullYear());
      setCurrentMonth(now.getMonth());
    }
  }, [checkIn]);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  const nextMonthYear = currentMonth === 11 ? currentYear + 1 : currentYear;
  const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const formatDateStr = (year: number, month: number, day: number) => {
    const m = String(month + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
  };

  const handleDateClick = (dateStr: string) => {
    if (dateStr < todayStr) return;

    if (!checkIn || (checkIn && checkOut)) {
      onSelectRange(dateStr, "");
    } else if (checkIn && !checkOut) {
      if (dateStr < checkIn) {
        onSelectRange(dateStr, "");
      } else if (dateStr === checkIn) {
        const nextDay = new Date(new Date(dateStr).getTime() + 86400000).toISOString().split("T")[0];
        onSelectRange(dateStr, nextDay);
        onClose();
      } else {
        onSelectRange(checkIn, dateStr);
        onClose();
      }
    }
  };

  const renderMonthCalendar = (year: number, month: number) => {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const blanks = Array.from({ length: firstDay });
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return (
      <div className="flex-1 min-w-[240px]">
        {/* Month Header */}
        <div className="text-center font-medium text-sm text-neutral-900 mb-3">
          {MONTH_NAMES[month]} {year}
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-neutral-400 mb-1">
          {DAYS.map((d) => (
            <div key={d} className="h-7 flex items-center justify-center">
              {d}
            </div>
          ))}
        </div>

        {/* Date Cells */}
        <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
          {blanks.map((_, i) => (
            <div key={`blank-${i}`} className="h-8 w-8" />
          ))}

          {days.map((day) => {
            const dateStr = formatDateStr(year, month, day);
            const isPast = dateStr < todayStr;
            const isCheckIn = dateStr === checkIn;
            const isCheckOut = dateStr === checkOut;
            const isSelected = isCheckIn || isCheckOut;

            const effectiveEnd = checkOut || (hoveredDate && checkIn && hoveredDate > checkIn ? hoveredDate : null);
            const isInRange = checkIn && effectiveEnd && dateStr > checkIn && dateStr < effectiveEnd;

            return (
              <div
                key={dateStr}
                onClick={() => !isPast && handleDateClick(dateStr)}
                onMouseEnter={() => !isPast && setHoveredDate(dateStr)}
                className={`h-8 flex items-center justify-center cursor-pointer transition-colors relative ${
                  isPast ? "text-neutral-300 cursor-not-allowed" : "text-neutral-800"
                } ${isInRange ? "bg-amber-50 text-amber-900" : ""}`}
              >
                <div
                  className={`w-7 h-7 flex items-center justify-center rounded-full text-xs transition-all ${
                    isSelected
                      ? "bg-black text-white font-semibold"
                      : !isPast
                      ? "hover:bg-neutral-200/80 active:scale-95"
                      : ""
                  }`}
                >
                  {day}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {/* Mobile: Smooth Bottom Sheet Drawer / Desktop: Upward Popover */}
      <div className="fixed sm:absolute inset-0 sm:inset-auto sm:bottom-full sm:mb-3 sm:left-1/2 sm:-translate-x-1/2 z-50 flex items-end sm:items-center justify-center bg-black/50 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none p-0 sm:p-0">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-neutral-200 p-5 w-full sm:w-[620px] max-w-2xl text-left max-h-[85vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Control Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-4 sticky top-0 bg-white z-10">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-neutral-800">
              <CalendarIcon size={16} className="text-amber-500" />
              <span>Select Stay Dates</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-700 transition-colors"
                aria-label="Previous Month"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-700 transition-colors"
                aria-label="Next Month"
              >
                <ChevronRight size={18} />
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-black ml-1"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Calendars: 1 month on mobile, 2 side-by-side on sm+ */}
          <div className="flex flex-col sm:flex-row gap-6 justify-between">
            {renderMonthCalendar(currentYear, currentMonth)}
            <div className="hidden sm:block flex-1">
              {renderMonthCalendar(nextMonthYear, nextMonth)}
            </div>
          </div>

          {/* Bottom Quick Status & Apply Button */}
          <div className="mt-5 pt-3 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-3">
            <div className="flex items-center gap-2 text-neutral-700">
              <span>{checkIn || "Check-In"}</span>
              <span>→</span>
              <span>{checkOut || "Check-Out"}</span>
            </div>

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-black text-white text-xs font-medium hover:bg-neutral-800 transition-all cursor-pointer"
            >
              Apply Dates
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
