// Pure helpers for search engines and AI crawlers, shared by the site and its check.
// Events come from data/events/*.yml in the shape lib/events.ts gives them.

const ZONES = { UK: "Europe/London", "United Kingdom": "Europe/London", Netherlands: "Europe/Amsterdam" };
const ISO_COUNTRY = { UK: "GB", "United Kingdom": "GB", Netherlands: "NL" };
const TBC = "[TBC]";

// "+01:00" for a local date and time in a time zone (good enough away from the DST switch hour).
export function utcOffset(date, time, zone) {
  const at = new Date(`${date}T${time}:00Z`);
  const name = new Intl.DateTimeFormat("en-GB", { timeZone: zone, timeZoneName: "longOffset" })
    .formatToParts(at)
    .find((p) => p.type === "timeZoneName").value; // "GMT+01:00", or "GMT" at UTC
  return name === "GMT" ? "+00:00" : name.slice(3);
}

const nextDay = (date) => new Date(Date.parse(`${date}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);

// schema.org start and end: full local times with their offset when the day and hours are known;
// a night that ends at or before it starts ends the next day. A month-only date stays "YYYY-MM".
export function eventTimes(e) {
  const exact = /^\d{4}-\d{2}-\d{2}$/.test(e.date);
  const zone = ZONES[e.country];
  if (!exact || !zone || !e.start) return { startDate: e.date };
  const startDate = `${e.date}T${e.start}:00${utcOffset(e.date, e.start, zone)}`;
  if (!e.end) return { startDate };
  const endDay = e.end <= e.start ? nextDay(e.date) : e.date;
  return { startDate, endDate: `${endDay}T${e.end}:00${utcOffset(endDay, e.end, zone)}` };
}

const known = (v) => v && v !== TBC;

// One line a search result or a link preview can show, built from the facts alone.
export function eventDescription(e) {
  const where = known(e.venue) ? ` at ${e.venue}, ${e.city}` : known(e.city) ? ` in ${e.city}` : "";
  const names = [...new Set(e.rooms.flatMap((r) => r.lineup.map((a) => a.name)).filter(known))];
  const lead = e.about ?? `${e.title}${where}${e.festival ? ` during ${e.festival}` : ""}.`;
  return names.length ? `${lead} Lineup: ${names.join(", ")}.` : lead;
}

// A schema.org MusicEvent for the event page. Tickets are linked, never priced or marked
// available: the site does not know either.
export function eventJsonLd(e, site) {
  const url = `${site}/events/${e.slug}`;
  const names = [...new Set(e.rooms.flatMap((r) => r.lineup.map((a) => a.name)).filter(known))];
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: e.title,
    url,
    ...eventTimes(e),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    ...(known(e.venue) && {
      location: {
        "@type": "Place",
        name: e.venue,
        address: { "@type": "PostalAddress", addressLocality: e.city, addressCountry: ISO_COUNTRY[e.country] ?? e.country },
      },
    }),
    ...([e.flyer, e.cover].some(Boolean) && { image: [e.flyer, e.cover].filter(Boolean).map((p) => site + p) }),
    description: eventDescription(e),
    organizer: [
      { "@type": "Organization", name: "AAA Events", url: site },
      ...(e.partner ? [{ "@type": "Organization", name: e.partner }] : []),
    ],
    ...(names.length && { performer: names.map((name) => ({ "@type": "MusicGroup", name })) }),
    ...(e.free && { isAccessibleForFree: true }),
    ...(e.upcoming && e.tickets?.length && { offers: e.tickets.map((t) => ({ "@type": "Offer", url: t.url })) }),
  };
}
