"use client";

import * as React from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 text-center bg-white dark:bg-neutral-950">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37] mb-3">
        Something Went Wrong
      </p>
      <h1 className="text-2xl sm:text-4xl font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
        Unable to load this page
      </h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mb-8">
        An unexpected error occurred. Please try again or return to the home page.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="px-6 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-sm font-medium hover:border-black dark:hover:border-white transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
