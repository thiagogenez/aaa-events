import type { MetadataRoute } from "next";
import { getEvents } from "@/lib/events";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Home, contact and every night; the privacy page is noindex and stays out.
export default function sitemap(): MetadataRoute.Sitemap {
  const events = getEvents();
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    ...events.map((e) => ({
      url: `${SITE_URL}/events/${e.slug}`,
      changeFrequency: e.upcoming ? ("weekly" as const) : ("yearly" as const),
      priority: e.upcoming ? 0.9 : 0.6,
    })),
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
