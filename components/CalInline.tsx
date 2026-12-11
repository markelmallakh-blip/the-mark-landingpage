"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { site } from "@/lib/site";

/**
 * Loaded only once the booking section is in view — the Cal.com bundle is the
 * single heaviest thing on this page and nobody needs it at the top.
 */
export default function CalInline() {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace: "themark" });
      if (cancelled) return;
      cal("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: {
          light: {
            "cal-brand": "#2732fa",
            "cal-bg": "#ffffff",
            "cal-bg-emphasis": "#f3f4f8",
            "cal-text": "#0b0d1f",
            "cal-text-emphasis": "#0b0d1f",
            "cal-border": "rgba(11,13,31,0.09)",
            "cal-border-emphasis": "rgba(11,13,31,0.2)",
          },
          dark: {},
        },
      });
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Cal
      namespace="themark"
      calLink={site.calLink}
      style={{ width: "100%", height: "100%", overflow: "scroll" }}
      config={{ layout: "month_view", theme: "light" }}
    />
  );
}
