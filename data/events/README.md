# Event data

One YAML file per event. The file name is the URL slug: `2027-01-16-chasing-dreams-360.yml`
becomes `/events/2027-01-16-chasing-dreams-360`.

Rules:

- Only real facts. RA and Skiddle are the canonical sources; list them under `sources`.
  A night RA never listed (the Apollo 84 nights at ADE 2025) takes another public listing
  (DJGuide) and the organisers' own Instagram posts instead.
- `date: "YYYY-MM-DD"` is an exact date. `date: "YYYY-MM"` means the day is to be confirmed.
  The date alone decides whether an event is upcoming or past.
- Anything unknown is written as `"[TBC]"`, never guessed.
- `tickets` (list of `{ label, url }`) is shown only for upcoming events and never claims availability.
- A lineup entry is a plain name, or `{ name, aaa, ra }`. `aaa` is the artist's slug on
  aaaartists.co (the name links to `https://aaaartists.co/artist/<aaa>`). `ra` is the slug of
  their RA profile (a small "RA" link to `https://ra.co/dj/<ra>`), copied from the RA event page.
  For a b2b or "x" billing, `ra` is a list in billing order: `[aldor, krevix]`.
- A room is `{ name, room, start, end, note, glow, flyer, lineup }`; only `lineup` is required.
  On the next event each room is a row of the departures board, so use `name` for the part of
  the night (Day party, After party) and `room` for where it happens. When the next event has
  two parts with a `glow` each, the home hero shows both flyers side by side (the first part
  falls back to the event `flyer`) and the lasers take the first colour over the left flyer and
  the second over the right one.
- `partner` marks an event AAA Events ran with someone else, named as RA credits them.
- `cover` is an official photo with people in it, shown behind the event's hero. Without one,
  the hero uses the shared crowd shot (`CROWD_PHOTO` in `lib/events.ts`).
