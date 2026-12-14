// Pure date helpers shared by the site and its check. Dates are "YYYY-MM-DD" (exact)
// or "YYYY-MM" (day to be confirmed). Comparison is on strings, so no timezone drift.

export function isExact(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date);
}

// today is "YYYY-MM-DD". A month-only date stays upcoming for its whole month.
export function isUpcoming(date, today) {
  return isExact(date) ? date >= today : date >= today.slice(0, 7);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function dateParts(date) {
  const [y, m, d] = date.split("-");
  const weekday = d ? DAYS[new Date(Date.UTC(+y, +m - 1, +d)).getUTCDay()] : null;
  return { year: y, month: MONTHS[+m - 1], monthNum: m, day: d ?? null, weekday };
}
