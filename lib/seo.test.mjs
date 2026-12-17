import assert from "node:assert/strict";
import { test } from "node:test";
import { eventDescription, eventJsonLd, eventTimes, utcOffset } from "./seo.mjs";

test("offsets follow each city's summer and winter time", () => {
  assert.equal(utcOffset("2027-01-16", "14:00", "Europe/London"), "+00:00");
  assert.equal(utcOffset("2026-08-22", "14:00", "Europe/London"), "+01:00");
  assert.equal(utcOffset("2026-10-23", "14:00", "Europe/Amsterdam"), "+02:00");
});

test("a night that runs past midnight ends the next day", () => {
  const t = eventTimes({ date: "2027-01-16", start: "14:00", end: "02:00", country: "UK" });
  assert.deepEqual(t, { startDate: "2027-01-16T14:00:00+00:00", endDate: "2027-01-17T02:00:00+00:00" });
});

test("a month-only date stays a month", () => {
  assert.deepEqual(eventTimes({ date: "2027-03", start: "14:00", country: "UK" }), { startDate: "2027-03" });
});

const night = {
  slug: "x",
  title: "Peach",
  date: "2027-03",
  venue: "[TBC]",
  city: "London",
  country: "UK",
  rooms: [{ lineup: [{ name: "[TBC]" }] }],
  upcoming: true,
};

test("unknowns stay out of the structured data and the description", () => {
  const ld = eventJsonLd(night, "https://aaaevents.co");
  assert.equal(ld.location, undefined);
  assert.equal(ld.performer, undefined);
  assert.equal(eventDescription(night), "Peach in London.");
});

test("tickets are linked, never priced or marked available", () => {
  const ld = eventJsonLd({ ...night, tickets: [{ label: "Skiddle", url: "https://skiddle.com/e/1" }] }, "https://aaaevents.co");
  assert.deepEqual(ld.offers, [{ "@type": "Offer", url: "https://skiddle.com/e/1" }]);
});
