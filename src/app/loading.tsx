import { Loader } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-dvh w-full grid place-items-center bg-white dark:bg-neutral-950 px-4">
      <div className="flex items-center justify-center">
        <Loader
          className="h-8 w-8 animate-spin text-[#d4af37]"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
