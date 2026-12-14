import { dateParts } from "./dates.mjs";
import type { AAAEvent } from "./events";

export const TBC = "[TBC]";

export function place(e: AAAEvent) {
  return e.venue.includes(e.city) ? e.venue : `${e.venue}, ${e.city}`;
}

export function topBilling(e: AAAEvent) {
  return e.headliners.join(", ") || e.rooms.flatMap((r) => r.lineup).slice(0, 2).map((a) => a.name).join(", ") || TBC;
}


export function hours(e: AAAEvent) {
  return e.start && e.end ? `${e.start} to ${e.end}` : TBC;
}

export function parts(e: AAAEvent) {
  const p = dateParts(e.date);
  return { ...p, day: p.day ?? TBC };
}

export function credit(e: AAAEvent) {
  return e.partner ? `AAA Events with ${e.partner}` : "AAA Events";
}
