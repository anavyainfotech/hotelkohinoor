"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function AnalyticsLinks() {
  useEffect(() => {
    function trackLink(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const url = new URL(anchor.href);
      if (url.protocol === "tel:") trackEvent("phone_click");
      else if (url.hostname === "wa.me") trackEvent("whatsapp_click");
      else if (url.hostname === "maps.app.goo.gl" || url.hostname === "maps.google.com"
        || (url.hostname === "www.google.com" && url.pathname.startsWith("/maps/"))) {
        trackEvent("get_directions");
      }
    }

    document.addEventListener("click", trackLink, true);
    return () => document.removeEventListener("click", trackLink, true);
  }, []);

  return null;
}
