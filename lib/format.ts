import { dateParts } from "./dates.mjs";
import type { AAAEvent } from "./events";

export const TBC = "[TBC]";

export function place(e: AAAEvent) {
  return e.venue.includes(e.city) ? e.venue : `${e.venue}, ${e.city}`;
}

export function hours(e: AAAEvent) {
  return e.start && e.end ? `${e.start} to ${e.end}` : TBC;
}

export function parts(e: AAAEvent) {
  const p = dateParts(e.date);
  return { ...p, day: p.day ?? TBC };
}


// "Saturday 16 January 2027"; a month-only date reads "January 2027, day [TBC]".
export function longDate(e: AAAEvent) {
  const [y, m, d] = e.date.split("-").map(Number);
  const at = new Date(Date.UTC(y, m - 1, d || 1));
  const f = (o: Intl.DateTimeFormatOptions) => at.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return d ? `${f({ weekday: "long" })} ${d} ${f({ month: "long" })} ${y}` : `${f({ month: "long" })} ${y}, day ${TBC}`;
}

// Series and festival on one line, without repeating a festival the series already names.
export function seriesLine(e: AAAEvent) {
  return [
    e.title.includes(e.series) ? null : e.series,
    e.festival && !e.series.includes(e.festival) && !e.title.includes(e.festival) ? e.festival : null,
  ]
    .filter(Boolean)
    .join(" · ");
}
