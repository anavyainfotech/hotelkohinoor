export default function Loading() {
  return (
    <div className="min-h-[70vh] w-full flex flex-col items-center justify-center bg-white dark:bg-neutral-950 px-4">
      <div className="flex items-baseline gap-1 text-base text-neutral-900 dark:text-neutral-100">
        <span>Loading</span>
        <span className="inline-flex items-center gap-1 ml-0.5" aria-hidden="true">
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </span>
      </div>
    </div>
  );
}
