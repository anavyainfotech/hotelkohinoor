import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 text-center bg-white dark:bg-neutral-950">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37] mb-3">
        Error 404
      </p>
      <h1 className="text-3xl sm:text-5xl font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-md mb-8">
        The page you are looking for might have been moved, removed, or does not exist.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="px-6 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Back to Home
        </Link>
        <Link
          href="/rooms"
          className="px-6 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-sm font-medium hover:border-black dark:hover:border-white transition-colors"
        >
          Explore Rooms
        </Link>
      </div>
    </div>
  );
}
