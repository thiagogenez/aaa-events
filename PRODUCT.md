# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 App Router with static export, Tailwind CSS 4, Node 24, event data edited as YAML in
`data/events/*.yml`. Same stack as the sibling site AAA Artists (`~/Documents/webpage`) so the
prototype can become the production site without a rewrite. CI, an API Worker, E2E tests and the
deploy pipeline are deliberately out of scope until the prototype is approved.

## Users

Trance fans in London and at ADE (Amsterdam Dance Event) who want to know what AAA Events is doing
next and get to the ticket page. They usually arrive from social posts, RA or Skiddle, often on a
phone. The archive of past events is secondary: it shows a fan, and anyone else checking, that
these nights really happened and who played them.

## Product Purpose

The site is the archive and calendar of AAA Events: the next events and every past one, with
date, venue, lineup, flyer and official photos. Success means a fan can see the next event
within the first screen and click through to its ticket page on RA or Skiddle.

## Positioning

AAA Events is a group of trance fans. The company, AAA Artists and Events Ltd, started in November
2024, and the first night was Fusion in London in January 2025, with Allen Watts and Doppenberg (per Paul). It is the
brand behind several named events: the Fusion series in London, ADE showcases and partnership
events such as Chasing Dreams. AAA Artists, the agency launched in 2026, is the next chapter of
the same team.

## Operating Context

- Each event has its own name. AAA Events is the brand behind it, not the event title.
- Some events are partnerships. They are credited as "AAA Events with <partner>", using the
  partner name exactly as RA credits it.
- Ticket sales happen off-site on RA or Skiddle. The site links out and never claims
  availability ("on sale", "sold out") unless Thiago says so.
- Past events show no ticket link.
- Any artist in a lineup who is on the AAA Artists roster links to their page at
  `https://aaaartists.co/artist/<slug>`, via an explicit slug field in the event YAML. Artists
  with an RA profile also get a small RA link, via an `ra` slug copied from the RA event page.

## Capabilities and Constraints

- Routes: home (our next event, the departures board of its parts, past events), an event page
  at `/events/[slug]`, `/contact` (form: suggestion, artist suggestion, event idea, other) and
  `/privacy`. The contact form validates in the browser only until the production Worker exists.
- Contact email: Enquiries@AAAevents.co, written in that case everywhere (Microsoft 365 on the aaaevents.co domain).
- Dates: `YYYY-MM-DD` is an exact date and `YYYY-MM` means the day is to be confirmed. The date
  alone decides whether an event is upcoming or past.
- Canonical sources for event facts are RA and Skiddle. Where they disagree with a flyer, RA and
  Skiddle win; the flyer is only an image. The old aaaevents.co site is not a source.
- The archive starts in 2025. Earlier events are not shown until real data exists.
- No third-party embeds (YouTube, SoundCloud, Instagram) in the prototype; in production they need
  consent before loading.
- The prototype runs locally and is shown to Paul (partner) by screen share. No deploy today.
- Will replace the current site at aaaevents.co after approval.

## Brand Commitments

- Name: AAA Events. Logo assets in `brand/`; the sharp filled square is the primary mark, the sharp
  outline square is secondary, the soft-cornered variants are not used. The logo is never redrawn.
- Shared DNA with AAA Artists: monochrome chrome, square corners, no decorative shadows, bold sans
  headlines with negative tracking, widely tracked uppercase labels, grid lines as dividers.
- Copy is British English in a plain human voice: no em or en dashes, no press-release phrasing.

## Evidence on Hand

- Event facts researched from RA (promoter page https://ra.co/promoters/142804) and Skiddle,
  2025 to January 2027.
- Official flyers and official photos from the AAA Instagram account (@aaaartistsevents).
- Fusion headliners so far include Allen Watts, Doppenberg, Artento Divini, Jorn van Deynhoven,
  Ruben de Ronde, C-Systems and Robbie Seed.
- No audience numbers, attendance figures, testimonials or press quotes exist. Never invent them.
  Missing facts appear as a visibly marked `[TBC]`, never as plausible text.

## Product Principles

- The next event comes first; every page leads to it.
- Only real data. A gap is shown as `[TBC]`, not filled in.
- Flyers and photos carry the colour and the energy; the interface stays out of their way.
- The date is the main point of hierarchy, because fans scan by date.
- Link the family: lineup artists on the AAA Artists roster lead to their agency page.
