"use client";

import { useEffect } from "react";
import { isUpcoming } from "@/lib/dates.mjs";

// A static build decides "upcoming" on the day it was built. If that day has passed in the
// visitor's browser, mark the page so CSS hides tickets and "Our next event" (.upcomingOnly)
// and shows .pastOnly instead. Runs after hydration, so the server HTML never mismatches.
export function StaleGuard({ date }: { date: string }) {
  useEffect(() => {
    // nights run past midnight (to about 04:00 UTC), so the date only counts as over 6 hours later
    const today = new Date(Date.now() - 6 * 3600e3).toISOString().slice(0, 10);
    if (!isUpcoming(date, today)) document.documentElement.dataset.past = "";
  }, [date]);
  return null;
}
