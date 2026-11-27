"use client";

import * as React from "react";
import { DayPicker, DateRange } from "react-day-picker";
import { format, differenceInCalendarDays, addDays, isBefore, startOfToday } from "date-fns";
import { motion, AnimatePresence } from "motion/react";
import { Calendar as CalendarIcon, X, RotateCcw } from "lucide-react";
import "react-day-picker/dist/style.css";

interface DayPickerRangeProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRange: DateRange | undefined;
  onSelectRange: (range: DateRange | undefined) => void;
  openUpward?: boolean;
}

export function DualCalendarDayPicker({
  isOpen,
  onClose,
  selectedRange,
  onSelectRange,
  openUpward = false,
}: DayPickerRangeProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [today, setToday] = React.useState<Date | undefined>(undefined);

  React.useEffect(() => {
    setToday(startOfToday());
  }, []);

  // Close on outside click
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

  const nightsCount = React.useMemo(() => {
    if (selectedRange?.from && selectedRange?.to) {
      return differenceInCalendarDays(selectedRange.to, selectedRange.from);
    }
    return 0;
  }, [selectedRange]);

  const handleClear = () => {
    onSelectRange(undefined);
  };

  const handleQuickPreset = (nights: number) => {
    const baseDate = today || new Date();
    const from = baseDate;
    const to = addDays(baseDate, nights);
    onSelectRange({ from, to });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {/* Mobile: Full/Bottom drawer with backdrop. Desktop: Anchored relative popover positioned smartly (downward or upward) */}
      <div
        className={`fixed sm:absolute inset-0 sm:inset-auto sm:left-1/2 sm:-translate-x-1/2 z-50 flex items-end sm:items-center justify-center bg-black/50 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none p-0 ${
          openUpward ? "sm:bottom-full sm:mb-3" : "sm:top-full sm:mt-3"
        }`}
      >
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: openUpward ? 20 : -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: openUpward ? 20 : -20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-neutral-200 p-4 sm:p-5 w-full sm:w-[670px] max-w-2xl text-left max-h-[85vh] sm:max-h-[80vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-2.5 border-b border-neutral-100 mb-2.5 sticky top-0 bg-white z-10">
            <div>
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-900">
                <CalendarIcon size={15} className="text-amber-500" />
                <span>
                  {nightsCount > 0
                    ? `${nightsCount} Night${nightsCount > 1 ? "s" : ""} Selected`
                    : "Select Dates"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {selectedRange?.from && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="flex items-center gap-1 text-[11px] text-neutral-500 hover:text-black px-2 py-0.5 rounded-sm hover:bg-neutral-100 transition-colors"
                >
                  <RotateCcw size={11} />
                  <span>Clear</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-black transition-colors"
                aria-label="Close calendar"
              >
                <X size={17} />
              </button>
            </div>
          </div>

          {/* Quick Presets Bar (Compact) */}
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            <button
              type="button"
              onClick={() => handleQuickPreset(1)}
              className="px-2.5 py-0.5 rounded-full border border-neutral-200 text-[11px] text-neutral-700 hover:border-black hover:bg-neutral-50 transition-all"
            >
              Tonight (1N)
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset(2)}
              className="px-2.5 py-0.5 rounded-full border border-neutral-200 text-[11px] text-neutral-700 hover:border-black hover:bg-neutral-50 transition-all"
            >
              Weekend (2N)
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset(3)}
              className="px-2.5 py-0.5 rounded-full border border-neutral-200 text-[11px] text-neutral-700 hover:border-black hover:bg-neutral-50 transition-all"
            >
              Darshan (3N)
            </button>
          </div>

          {/* Custom Styled DayPicker (1 month on mobile, 2 months on desktop) */}
          <div className="flex justify-center custom-daypicker-wrap py-1">
            <DayPicker
              mode="range"
              selected={selectedRange}
              onSelect={onSelectRange}
              disabled={today ? { before: today } : undefined}
              numberOfMonths={1}
              className="sm:hidden font-poppins"
            />
            <DayPicker
              mode="range"
              selected={selectedRange}
              onSelect={onSelectRange}
              disabled={today ? { before: today } : undefined}
              numberOfMonths={2}
              className="hidden sm:block font-poppins"
            />
          </div>

          {/* Bottom Bar: Range Preview & Apply Button */}
          <div className="mt-5 pt-3.5 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-600 gap-3">
            <div className="flex items-center gap-3">
              <div>
                <span className="text-neutral-400 block text-[10px] uppercase font-medium">Check-In</span>
                <span className="font-semibold text-neutral-900 text-xs sm:text-sm">
                  {selectedRange?.from ? format(selectedRange.from, "EEE, dd MMM yyyy") : "Select date"}
                </span>
              </div>
              <span className="text-neutral-300 font-light">→</span>
              <div>
                <span className="text-neutral-400 block text-[10px] uppercase font-medium">Check-Out</span>
                <span className="font-semibold text-neutral-900 text-xs sm:text-sm">
                  {selectedRange?.to ? format(selectedRange.to, "EEE, dd MMM yyyy") : "Select date"}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={!selectedRange?.from || !selectedRange?.to}
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
            >
              Apply Dates ({nightsCount} {nightsCount === 1 ? "Night" : "Nights"})
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
