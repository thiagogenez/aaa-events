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

const isPublicFile = (p) => typeof p === "string" && p.startsWith("/") && fs.existsSync(path.join("public", p));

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
    for (const k of ["start", "end"]) if (e[k] !== undefined) assert.match(e[k], TIME, `${k} is HH:MM`);
    if (e.glow !== undefined) assert.match(e.glow, HEX, "glow is a hex colour");

    assert.ok(Array.isArray(e.headliners), "headliners is a list");
    assert.ok(Array.isArray(e.rooms) && e.rooms.length, "rooms is a non-empty list");
    const names = new Set();
    for (const r of e.rooms) {
      for (const k of ["start", "end"]) if (r[k] !== undefined) assert.match(r[k], TIME, `room ${k} is HH:MM`);
      if (r.glow !== undefined) assert.match(r.glow, HEX, "room glow is a hex colour");
      if (r.flyer !== undefined) assert.ok(isPublicFile(r.flyer), `${r.flyer} exists in public/`);
      assert.ok(Array.isArray(r.lineup) && r.lineup.length, "each room has a lineup");
      for (const a of r.lineup) {
        const artist = typeof a === "string" ? { name: a } : a;
        assert.ok(artist.name?.trim(), "artist has a name");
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
      assert.ok(t.label && /^https:\/\//.test(t.url), "ticket has a label and an https url");
    }
    assert.ok(Array.isArray(e.sources) && e.sources.length, "sources are listed");
    for (const s of e.sources) assert.match(s, /^https:\/\//, "source is an https url");

    for (const p of [e.flyer, e.cover, ...(e.photos ?? [])].filter(Boolean)) {
      assert.ok(isPublicFile(p), `${p} exists in public/`);
    }
  });
}
