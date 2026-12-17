import { getEvents } from "@/lib/events";
import { longDate, place } from "@/lib/format";
import { CONTACT_EMAIL, SITE_URL, SOCIALS } from "@/lib/site";

export const dynamic = "force-static";

// /llms.txt: a plain summary for AI assistants, rebuilt from the event data on every build.
export function GET() {
  const events = getEvents();
  const line = (e: (typeof events)[number]) => `- [${e.title}](${SITE_URL}/events/${e.slug}): ${longDate(e)}, ${place(e)}`;
  const upcoming = events.filter((e) => e.upcoming);
  const past = events.filter((e) => !e.upcoming).reverse();
  const body = [
    "# AAA Events",
    "",
    "> Trance nights in London and showcases at Amsterdam Dance Event (ADE), run by AAA Artists and Events Ltd since November 2024. The Fusion series is AAA's London night.",
    "",
    "## Upcoming nights",
    ...(upcoming.length ? upcoming.map(line) : ["- None announced yet."]),
    "",
    "## Past nights",
    ...past.map(line),
    "",
    "## Contact",
    `- Email: ${CONTACT_EMAIL}`,
    `- Contact form: ${SITE_URL}/contact`,
    ...SOCIALS.map((x) => `- ${x.label}: ${x.href}`),
    "- Agency: https://aaaartists.co",
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
