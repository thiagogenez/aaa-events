// Validates every event YAML against the rules in data/events/README.md, so a bad edit
// fails CI instead of shipping a broken or invented page.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { load } from "js-yaml";

const DIR = "data/events";
const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".yml"));
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const HEX = /^#[0-9a-f]{6}$/i;

const EVENT_KEYS = new Set([
  "title", "series", "date", "start", "end", "venue", "city", "country", "festival", "partner", "free", "about",
  "headliners", "rooms", "tickets", "flyer", "glow", "cover", "photos", "sources",
]);
const ROOM_KEYS = new Set(["name", "room", "start", "end", "note", "glow", "flyer", "lineup"]);
const ARTIST_KEYS = new Set(["name", "aaa", "ra"]);
const unknown = (o, allowed) => Object.keys(o).filter((k) => !allowed.has(k));

const isPublicFile = (p) =>
  typeof p === "string" && p.startsWith("/") && fs.statSync(path.join("public", p), { throwIfNoEntry: false })?.isFile();

test("there are events", () => assert.ok(files.length > 0));

for (const f of files) {
  test(f, () => {
    const e = load(fs.readFileSync(path.join(DIR, f), "utf8"));
    assert.match(f, /^\d{4}-\d{2}(-\d{2})?-[a-z0-9-]+\.yml$/, "file name is <date>-<slug>.yml");
    for (const k of ["title", "series", "venue", "city", "country"]) {
      assert.equal(typeof e[k], "string", `${k} is a string`);
      assert.ok(e[k].trim(), `${k} is not empty`);
    }
    assert.match(e.date, /^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/, "date is YYYY-MM-DD or YYYY-MM");
    assert.ok(f.startsWith(e.date), "file name starts with the event date");
    assert.deepEqual(unknown(e, EVENT_KEYS), [], "no unknown event keys (typo?)");
    if (e.date.length === 10) {
      assert.ok(new Date(`${e.date}T00:00:00Z`).toISOString().startsWith(e.date), "date exists on the calendar");
    }
    for (const k of ["festival", "partner", "about", "flyer", "cover", "glow"]) {
      if (e[k] !== undefined) assert.equal(typeof e[k], "string", `${k} is a string`);
    }
    if (e.free !== undefined) assert.equal(typeof e.free, "boolean", "free is true or false");
    if (e.photos !== undefined) assert.ok(Array.isArray(e.photos), "photos is a list");
    for (const k of ["start", "end"]) if (e[k] !== undefined) assert.match(e[k], TIME, `${k} is HH:MM`);
    if (e.glow !== undefined) assert.match(e.glow, HEX, "glow is a hex colour");

    assert.ok(Array.isArray(e.headliners), "headliners is a list");
    assert.ok(Array.isArray(e.rooms) && e.rooms.length, "rooms is a non-empty list");
    const names = new Set();
    const roomNames = new Set();
    for (const r of e.rooms) {
      assert.deepEqual(unknown(r, ROOM_KEYS), [], "no unknown room keys (typo?)");
      assert.ok(!roomNames.has(r.name ?? ""), `room names are unique (${r.name ?? "unnamed"})`);
      roomNames.add(r.name ?? "");
      const inRoom = new Set();
      for (const k of ["start", "end"]) if (r[k] !== undefined) assert.match(r[k], TIME, `room ${k} is HH:MM`);
      if (r.glow !== undefined) assert.match(r.glow, HEX, "room glow is a hex colour");
      if (r.flyer !== undefined) assert.ok(isPublicFile(r.flyer), `${r.flyer} exists in public/`);
      assert.ok(Array.isArray(r.lineup) && r.lineup.length, "each room has a lineup");
      for (const a of r.lineup) {
        const artist = typeof a === "string" ? { name: a } : a;
        assert.ok(artist.name?.trim(), "artist has a name");
        assert.deepEqual(unknown(artist, ARTIST_KEYS), [], `${artist.name}: no unknown keys`);
        assert.ok(!inRoom.has(artist.name), `${artist.name} is listed once per room`);
        inRoom.add(artist.name);
        names.add(artist.name);
        if (artist.aaa !== undefined) assert.match(artist.aaa, SLUG, `${artist.name}: aaa slug`);
        const ra = artist.ra === undefined ? [] : [artist.ra].flat();
        for (const s of ra) assert.match(s, /^[a-z0-9-]+$/, `${artist.name}: ra slug`);
        if (Array.isArray(artist.ra)) {
          assert.equal(artist.ra.length, artist.name.split(/ b2b | x /i).length, `${artist.name}: one ra slug per artist`);
        }
      }
    }
    for (const h of e.headliners) assert.ok(names.has(h), `headliner ${h} is in a lineup`);

    for (const t of e.tickets ?? []) {
      assert.equal(typeof t.label, "string", "ticket label is text");
      assert.match(t.url, /^https:\/\//, "ticket url is https");
    }
    assert.ok(Array.isArray(e.sources) && e.sources.length, "sources are listed");
    for (const s of e.sources) assert.match(s, /^https:\/\//, "source is an https url");

    for (const p of [e.flyer, e.cover, ...(e.photos ?? [])].filter(Boolean)) {
      assert.ok(isPublicFile(p), `${p} exists in public/`);
    }
  });
}
