import fs from "node:fs";
import path from "node:path";
import { load } from "js-yaml";
import { isUpcoming } from "./dates.mjs";

export type Artist = { name: string; aaa?: string; ra?: string | string[] };
export type Room = { name?: string; room?: string; start?: string; end?: string; note?: string; glow?: string; flyer?: string; lineup: Artist[] };
export type AAAEvent = {
  slug: string;
  title: string;
  series: string;
  date: string;
  start?: string;
  end?: string;
  venue: string;
  city: string;
  country: string;
  festival?: string;
  partner?: string;
  free?: boolean;
  about?: string;
  headliners: string[];
  rooms: Room[];
  tickets?: { label: string; url: string }[];
  flyer?: string;
  glow?: string;
  photos?: string[];
  cover?: string;
  sources: string[];
  upcoming: boolean;
};

const DIR = path.join(process.cwd(), "data/events");
const today = new Date().toISOString().slice(0, 10);

type RawRoom = Omit<Room, "lineup"> & { lineup: (string | Artist)[] };

export function getEvents(): AAAEvent[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".yml"))
    .map((f) => {
      const raw = load(fs.readFileSync(path.join(DIR, f), "utf8")) as Omit<AAAEvent, "rooms"> & {
        rooms: RawRoom[];
      };
      return {
        ...raw,
        slug: f.replace(/\.yml$/, ""),
        rooms: raw.rooms.map((r) => ({
          ...r,
          lineup: r.lineup.map((a) => (typeof a === "string" ? { name: a } : a)),
        })),
        upcoming: isUpcoming(raw.date, today),
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

export const artistUrl = (slug: string) => `https://aaaartists.co/artist/${slug}`;
export const raUrl = (slug: string) => `https://ra.co/dj/${slug}`;

// A crowd shot from an AAA night, behind any hero whose event has no `cover` of its own.
export const CROWD_PHOTO = "/events/2026-08-22-fusion-daxson/crowd.webp"; // a still from the XOYO night video on Instagram (post DcyuofCsI8Y)
