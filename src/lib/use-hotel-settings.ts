"use client";

import * as React from "react";
import { DEFAULT_HOTEL_SETTINGS, type HotelSettings } from "@/lib/hotel-settings";

export function useHotelSettings() {
  const [settings, setSettings] = React.useState<HotelSettings>(DEFAULT_HOTEL_SETTINGS);

  React.useEffect(() => {
    const controller = new AbortController();
    fetch("/api/site-settings", { signal: controller.signal })
      .then(async (response) => {
        const data = await response.json() as Partial<HotelSettings> & { error?: string };
        if (!response.ok) throw new Error(data.error || "Could not load hotel settings.");
        setSettings({ ...DEFAULT_HOTEL_SETTINGS, ...data });
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          console.error("Could not load public hotel settings:", error);
        }
      });

    return () => controller.abort();
  }, []);

  return settings;
}
