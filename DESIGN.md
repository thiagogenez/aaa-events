---
name: AAA Events
description: The room at 2am. A black, ruled lighting rig where the only colour is the flyer's own light.
colors:
  void-black: "#000000"
  haze-white: "#f2f2f2"
  hot-white: "#ffffff"
  smoke: "rgba(242, 242, 242, 0.64)"
  hairline: "rgba(242, 242, 242, 0.14)"
typography:
  display:
    fontFamily: "system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(6.5rem, 17vw, 17rem)"
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  headline:
    fontFamily: "system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  title:
    fontFamily: "system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.18em"
rounded:
  square: "0px"
spacing:
  gutter: "clamp(1rem, 3vw, 2.5rem)"
  tight: "0.75rem"
  group: "1.5rem"
  block: "2rem"
  section: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.haze-white}"
    textColor: "{colors.void-black}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0 1.5rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.hot-white}"
    textColor: "{colors.void-black}"
  button-ghost:
    backgroundColor: "{colors.void-black}"
    textColor: "{colors.haze-white}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0 1.5rem"
    height: "3.25rem"
  nav-link:
    textColor: "{colors.smoke}"
    typography: "{typography.label}"
    height: "44px"
  nav-link-hover:
    textColor: "{colors.haze-white}"
  archive-row:
    backgroundColor: "{colors.void-black}"
    textColor: "{colors.haze-white}"
    typography: "{typography.title}"
    padding: "1.1rem 0"
  archive-thumb:
    size: "56px"
    rounded: "{rounded.square}"
---

# Design System: AAA Events

> **Prototype status.** This records the blend Paul asked for on 14 December 2026: the lasers of "Laser Grid" (A), the split-flap departures board of C and the black-slab archive of B, all on the dark ground of A. The first build was the "Laser Grid" world (seed c16bd438). It is dark only: there is no light theme yet. Mobile is a first pass, single breakpoint at 800px. The system font stack is shared with AAA Artists by brand decision, not as a default left unchosen. Colour comes only from each flyer's `glow` (a hex in the event YAML); the fixed palette below is achromatic on purpose. Section headings keep the DESIGN.md spec spelling ("Colors") so tooling can parse them; prose uses British English.

## Overview

**Creative North Star: "The Room at 2am"**

The page is a dark club seen from the floor. The ruled 12-column grid AAA Artists uses for layout is reused here as a lighting rig: hairlines at 14% white run the full height of every page, and everything sits on true black. The brightest object in the room is the date of the next night, set at display scale in tabular figures (16.01). The flyer is not pasted on as a picture; it is treated as light, screened into the black with dissolving edges and a blurred spill of its own colour, while a canvas laser fan in that colour rises from beneath it.

Density is low at the top and tight below. The hero gives one night the whole viewport; the archive then switches to a departures board: fixed columns, tabular dates, one hairline per row. Past nights rest in greyscale and wake in colour on hover, with a single beam of their own glow scanning across the row.

Everything structural is square, white and typographic. There are no radii, no cards and no elevation. The only chroma on any page is borrowed from a flyer, so every event page and every home state takes on the colour of the night it leads with.

**Key Characteristics:**
- True black ground with a full-height 12-column hairline grid (4 columns under 800px).
- White bold sans, tight negative tracking at size, widely tracked uppercase labels.
- Display date in day.month tabular figures as the hero.
- Colour is per event, injected as `--glow` from the flyer, never fixed in the palette.
- Square corners everywhere; borders are 1px hairlines.
- Light, not shadow: depth comes from additive glow, haze and screen blending.

## Colors

An achromatic rig (black, two whites, two translucent whites) lit by one borrowed colour per page.

### Primary
- **Haze White** (`haze-white`): all primary text, headings, the display date, the primary button fill, focus rings, the text caret and the selection background. Slightly off pure white so the hot-white hover can read as a step brighter.
- **Hot White** (`hot-white`): reserved for the primary button hover and as the `--glow` fallback when an event has no flyer colour. Never used for text at rest.

### Neutral
- **Void Black** (`void-black`): the only background. Also the text colour on the primary button and the selection text.
- **Smoke** (`smoke`): secondary text at 64% of haze white. Venue and series lines, metadata under the date, nav links at rest, year labels, lineup room names, footer base line.
- **Hairline** (`hairline`): every rule in the system at 14% of haze white. The background column grid, section dividers, archive row rules, ghost button borders, lineup list rules.

### The borrowed colour: `--glow`
Each event YAML carries `glow`, the flyer's dominant colour as a hex (shipped values range across violets, magentas, oranges and a gold). It is set as the `--glow` custom property on the page wrapper (from the next night on the home page, from the event itself on an event page) and on each archive row. It drives: the laser fan, the two radial haze pools in the hero (22% and 9% mixed into transparent), the scan beam on archive rows, and the footer social link hover. The flyer's own blurred spill carries the same colour by construction.

### Named Rules
**The Borrowed Light Rule.** No hue is ever hard-coded. Colour enters a page only through `--glow` from the event data or the flyer image itself; the fixed palette stays black and white.

**The One Hairline Rule.** Every divider, border and grid line is 1px of `hairline`. There is no second border weight or tone.

## Typography

**Display Font:** system-ui (with -apple-system, Helvetica Neue, Arial, sans-serif)
**Body Font:** the same stack
**Label Font:** the same stack, uppercase and tracked

**Character:** One neo-grotesque family doing every job, separated by weight and tracking rather than by face: heavy and tightly tracked at size, widely tracked and small for labels. The stack is a brand decision shared with AAA Artists.

### Hierarchy
- **Display** (800, clamp 6.5rem to 17rem, line-height 0.82, -0.04em, tabular figures): the event date as day.month. One per page, in the hero only. 30vw under 800px.
- **Headline** (700, clamp 2rem to 3.5rem, line-height 1, -0.03em, balanced wrap): the event title, section heads (Archive, Lineup, Photos) and footer heads (About, Contact).
- **Lead** (400, clamp 1.25rem to 1.75rem, line-height 1.4, -0.01em, max 40rem): the About paragraph. The venue line under the event title uses 1.25rem in smoke.
- **Title** (700, 1.125rem): archive row titles and pager links. Archive row dates step up to 1.75rem / 700 / -0.04em in tabular figures (1.25rem under 800px).
- **Body** (400, 1rem, line-height 1.5): running text. Inline lineups open up to line-height 1.7 and cap at 40rem.
- **Label** (600, 0.75rem, 0.18em, uppercase): navigation, metadata under the date, lineup room names, fact terms, pager captions, footer base line. Buttons use the label at weight 700.

Lineup lists on the event page run a ramp of their own: 1.25rem / 600 / -0.01em per artist, with headliners at clamp 1.75rem to 2.5rem / 800 / -0.03em.

### Named Rules
**The Departure Board Rule.** Every date, year, count and time is set with tabular figures, and dates are written day.month with a full stop (23.10), never with a month name in the display or row slot.

**The Tracking Inversion Rule.** Tracking tightens as size grows (-0.01em to -0.04em) and opens only for uppercase labels (0.18em). Mixed-case text is never letter-spaced open.

## Layout

The page is a full-bleed 12-column grid drawn as a background of vertical hairlines (each column `100% / 12`), dropping to 4 columns (25%) under 800px. Content does not snap to every drawn column, but the major splits follow it: the hero and footer split 7fr / 5fr, and the archive's year column is exactly one twelfth wide.

Horizontal padding everywhere is the gutter (clamp 1rem to 2.5rem). Sections open with 4.5rem of top padding; groups inside them step at 0.75rem, 1.5rem and 2rem. The hero aligns its contents to the bottom edge, so the date and actions sit low with the flyer beside them, and on the home page it fills the first viewport.

Archive rows are a fixed five-column grid: date (6.5rem), title, place, top billing, 56px thumbnail. Under 800px they collapse to date, title and a 48px thumbnail; place and billing are hidden, the hero stacks with the flyer below the text at 62vh, and the nav hides Next and Contact. This mobile behaviour is a first pass.

## Elevation & Depth

The system is flat. Nothing is lifted and nothing casts a shadow downward. Depth is made of light instead: additive canvas beams, radial haze pools mixed from `--glow`, and screen blending that lets the flyer's black vanish into the page. Stacking is a plain z-index order (lasers and haze at the back, hero content at 1, nav at 3).

### Light Vocabulary
- **Laser fan**: nine beams from a source below the flyer, each drawn as bloom (18px at 7%), haze (5px at 22%) and hot core (1.4px at full), fading along their length, with a radial hot spot at the source. A slow sweep and a light flicker animate it; it pauses off-screen and draws one still frame under reduced motion. Lasers appear only for upcoming nights.
- **Haze pools**: two radial gradients of `--glow` behind the hero, one under the flyer (22%) and one behind the text (9%).
- **Flyer spill**: a copy of the flyer scaled 1.35, blurred 70px, saturated 1.6, at 45% opacity in screen blend.
- **Scan beam**: a 1px vertical line of `--glow` with a 12px glow that sweeps across an archive row on hover or focus.

### Named Rules
**The Light Not Shadow Rule.** A glow is allowed only when it is emitted light in the event's colour. Grey drop shadows, offset shadows and raised surfaces do not exist in this world.

## Shapes

Every corner is square (0px). Buttons, thumbnails, photos and focus rings are rectangles. The only soft edge in the system is the flyer, whose radial mask dissolves it from 70% of its closest side outwards, and the beams and haze around it. Borders are always the 1px hairline; focus is a 2px haze white outline offset 3px.

## Components

### Buttons
Square, white, uppercase and loud enough to find in the dark.
- **Shape:** square corners, 3.25rem minimum height, 1.5rem side padding, label type at 0.875rem/700, an inline arrow icon spaced 0.6em when the link leaves the site.
- **Press:** buttons answer the press itself, since a phone has no hover: they sink to 0.97 scale and light up at once on `:active` (colour only under reduced motion).
- **Primary:** haze white fill with void black text. The first ticket link is always primary.
- **Hover / Focus:** primary brightens to hot white; ghost border moves from hairline to haze white. Transitions run 0.2s on background and border colour. Focus is the global 2px ring.
- **Ghost:** transparent with a 1px hairline border and haze white text. Used for further ticket outlets, Full lineup and the RA listing link on past nights.

### Navigation
A single bar: the square logo at 56px (inverted to white) on the left, label-style links on the right in smoke, 44px tall targets, hover to haze white over 0.2s. A hairline closes it off. Outbound links carry the arrow icon.

### Two-part Hero (signature)
When the next event has two parts with their own `glow` (day party, after party), the hero shows both flyers side by side on the 5/7 split, each captioned on two lines, the part over its hours, so a time never breaks in half, and a single laser fan rises between them. Each beam takes the colour of the flyer it points at, each part's `glow` sampled from its own flyer (for Chasing Dreams 360: the orange ring of the day party flyer, the blue of the After Dark flyer), blending as the sweep carries it across the middle. Two haze pools sit under the flyers in the same colours. The kicker carries a small white light that blinks slowly on the next event, like a gate's boarding light (static on other pages, off under reduced motion). A part without its own flyer shows a dashed `[TBC]` frame.

### Departures Board (signature)
Under the hero, "Timetable" (with the long date as a smoke label) lists each part of the next event on one line, read like a flight: start, end, part name and destination (the venue), all in larger board tiles (`Flaps`, board size, #1c1c1c with a faint hairline) separated by plain hyphens in smoke. The start and end times glow board amber (#ffb000), the one place that colour appears; the part and venue stay white. Part names are padded with blank tiles to the longest one, so the hyphens and the venue line up in columns, and the room sits right-aligned as a smoke label. Under 800px a line breaks cleanly into the two halves (`14:00 - 22:00`, then `DAY PARTY - EGG LONDON`) with the room under them. Any later upcoming nights get a "Coming up" section on home between the board and the archive, on the same slabs as the archive, always shown: until a later night is announced, it holds one `[TBC]` card, "Next night to be announced", so the room for future events is visible. What is not known yet reads `[TBC]`: a month-only date shows a small dashed `[TBC]` in place of the day, and a missing flyer leaves a "Flyer [TBC]" label in the slab's glow. Under the board sit the ticket buttons again and any room notes ("After party: Included in the ticket").

### Shared Next-event Hero
The home page and every upcoming event's own page render the same hero and board (`components/NextEvent.tsx`): split-flap date with the weekday (`SAT 16 JAN`, nothing repeated under it: a night of two parts shows each part's hours in its flyer caption, a single night shows its hours on a line under the tiles), title, place and series, the night's one-line description (`about`) in white, Skiddle as the primary button with RA beside it, and on home a plain underlined "The night in full" link that moves client-side (`next/link`) straight to the event page's lineup, the part the hero has not shown. Past events use a split-flap date with the year ("22 AUG 2026"), held still, with only the hours under it, under a "Past event" kicker, with no lasers and an RA listing link. `StaleGuard` hides the tickets and "Our next event" in the browser once the date has passed, until the next build moves the night into the archive.

### Split-flap Date
The home hero date is `SAT 16 JAN` in split-flap cells at the xl size, capped at 10vw so it and "22 AUG 2026" fit a phone: each character on a #141414 cell with a 1px black seam across the middle. Each cell turns on its own drum (digits through the four digits before its own, letters through letters, a colon never moves), the cells starting 40ms apart in reading order so the board updates as a wave, 60ms a glyph, with the old top half falling on its hinge at the seam (80ms, ease-in) on every change. A timetable row's `delay` holds it back 60ms a step, so row two follows row one. Every flap on the page flips again on the turn of each minute, like a board refreshing, but only while on screen and with the tab visible. Reduced motion shows the final text at once and never animates. It never wraps.

### Archive Slab (signature)
Past events as a grid of 4:5 slabs, five across (two on a phone). The home page shows only the newest five (four on a phone), one full row, and a ghost "Show all N nights" button (`<details>`, no script) opens the rest in the same grid, so a row is never half empty. Each slab is near-black (#0b0b0b) with a hairline outline and a pool of the night's `--glow`, the day and month on one line at the foot so the flyer's own name stays visible, the flyer screened at 60% with most of its colour drained behind a huge day number (full colour by default on touch screens, which have no hover), month and year as a label at the foot, title and place underneath. On hover or focus the outline takes `--glow` and the flyer returns to full colour. Slabs are flat: no radius, no shadow. They are the one place content sits in a block, by Paul's choice.

### Crowd Photo
Every hero sits on an official photo with people in it (the event's `cover`, or the shared crowd shot: a still of the floor under lasers from the XOYO night video), pushed down to 70% brightness and covered by a left-to-right black shade so the text keeps contrast. On the next night's hero the photo also loses most of its own colour (30% saturation, 65% brightness), so the flyers and beams carry the night's two colours; past nights keep their covers in colour, since each cover is that night. The lasers and haze draw on top of it.

### RA Badge
A small outlined "RA" after an artist's name links to their RA profile (0.65rem, 700, hairline border that turns ink on hover, with its hit area padded out to about 40px). It is the only text below 0.75rem and only ever appears next to a name.

### Flyer (signature)
The flyer rendered as light: the art screened onto the black with a radial edge mask, over its own blurred colour spill. It never gets a frame, border, shadow or background panel.

### Laser Hero (signature)
The hero of the home page and every event page: display date, metadata label, event title, venue line, lineup or facts, actions, with the flyer at the right on a 7/5 split, haze pools behind, and the laser fan when the night is upcoming.

### Lineup Rooms
Event page lineups in auto-fit columns (minimum 20rem). Each room opens with a 3px bar on the left in the room's own colour (`glow`). On a past night the room name sits on still board tiles over a smoke label with room, hours and note; on an upcoming night, whose parts, hours and rooms are already on the timetable above, it is just the part name in plain type (1.5rem/800). An upcoming page shows no Photos section until there are photos; a past one shows them two to a row, a lone or odd last photo running full width. Artists sit in hairline-ruled rows at 1.375rem/700; headliners jump to display size. Under each name sits a quiet smoke label line of outbound links: "AAA Artists" for roster artists and "RA" for anyone with an RA profile; a b2b billing gets one "RA <name>" link per artist. The links name their destination, so no legend is needed.

### Contact Page
The contact intro takes the light of the next night: a seven-beam laser fan at 55% and a haze pool in the next event's `glow` behind it, a "Contact" square-marker kicker, and "SAY HELLO" on split-flap tiles (`Flaps`, lg).

### Footer
About and Contact on the 7/5 split: the contact email, a line pointing to the contact form, social links as a hairline-ruled list with right-aligned arrows that take the page's `--glow` on hover, and a base line with the wordmark, the copyright line (© year, AAA Artists and Events Ltd) and the Privacy link.

### Contact Form
Name and email side by side, the topic as a row of square toggles (selected is ink on void), an optional artist field that appears only for "Artist suggestion", the message, a privacy line and the ink submit button. Inputs are #0b0b0b with a hairline border that turns ink on focus and red only after the user has interacted with an invalid field.

### TBC Marker (prototype only)
Gaps in real data are shown as `[TBC]` with a 1px dashed outline in the current text colour, offset 2px. This exists because the prototype refuses invented content; it should disappear as data arrives, not spread as decoration.

## Do's and Don'ts

### Do:
- **Do** set `--glow` from the event's `glow` on the page wrapper and on every archive row, and let lasers, haze, scan beams and link hovers read from it.
- **Do** keep the background pure void black with the 12-column hairline grid behind every page (4 columns under 800px).
- **Do** set dates as day.month in tabular figures, at display scale (800, -0.04em) in the hero.
- **Do** use the uppercase label (0.75rem, 600, 0.18em) for navigation, metadata and captions, and never smaller than 0.75rem.
- **Do** render flyers through the Flyer treatment: screen blend, dissolving mask, blurred spill.
- **Do** keep past flyers greyscale at rest and restore colour on hover or focus.
- **Do** honour reduced motion: one still laser frame, no scan, no transitions.

### Don't:
- **Don't** hard-code any hue. A colour that is not black, white or the event's `glow` does not belong.
- **Don't** round corners or put content in cards, panels or raised boxes.
- **Don't** use grey or offset drop shadows; the only glow is emitted light in `--glow`.
- **Don't** frame the flyer, give it a border or set it on a coloured panel.
- **Don't** open the tracking on mixed-case text or tighten it on uppercase labels.
- **Don't** introduce a second border weight or tone beyond the 1px hairline.
- **Don't** use glyph arrows; outbound links use the drawn arrow icon that matches label weight.
