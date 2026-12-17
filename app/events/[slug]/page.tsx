import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Flyer } from "@/components/Flyer";
import { ArtistName } from "@/components/Lineup";
import { Flaps } from "@/components/Flaps";
import { NextHero, Timetable } from "@/components/NextEvent";
import { Footer, Nav } from "@/components/Site";
import { type AAAEvent, CROWD_PHOTO, getEvents } from "@/lib/events";
import { hours, parts, place, seriesLine, TBC } from "@/lib/format";
import { eventDescription, eventJsonLd } from "@/lib/seo.mjs";
import { EXTERNAL, SITE_URL } from "@/lib/site";
import home from "../../home.module.css";
import s from "./event.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = getEvents().find((x) => x.slug === slug);
  if (!e) return {};
  const description = eventDescription(e);
  const images = [e.flyer, e.cover].filter((x): x is string => Boolean(x));
  return {
    title: e.title,
    description,
    alternates: { canonical: `/events/${e.slug}` },
    openGraph: { title: e.title, description, ...(images.length && { images }) },
  };
}

// The facts block: partner credit, free entry and the short description, when there are any.
// An upcoming night carries its description in the hero, so it passes about={false}.
function Facts({ e, about = true }: { e: AAAEvent; about?: boolean }) {
  if (!e.partner && !e.free && !(about && e.about)) return null;
  return (
    <dl className={s.facts}>
      {e.partner && (
        <div>
          <dt className="label">Presented by</dt>
          <dd>AAA Events with {e.partner}</dd>
        </div>
      )}
      {e.free && (
        <div>
          <dt className="label">Entry</dt>
          <dd>Free</dd>
        </div>
      )}
      {about && e.about && (
        <div className={s.wide}>
          <dt className="label">The night</dt>
          <dd>{e.about}</dd>
        </div>
      )}
    </dl>
  );
}

function PastHero({ e }: { e: AAAEvent }) {
  const p = parts(e);
  const ra = e.sources.find((u) => new URL(u).hostname === "ra.co");
  return (
    <section className={`${home.hero} ${s.hero}`} aria-labelledby="next-title">
      <img src={e.cover ?? CROWD_PHOTO} alt="" className={home.photo} fetchPriority="high" />
      <div className={home.shade} aria-hidden />
      <div className={home.haze} aria-hidden />
      <div className={home.heroText}>
        <p className={home.kicker}>Past event</p>
        <Flaps text={`${p.day} ${p.month} ${p.year}`} size="xl" still />
        <p className={`${home.dateSub} tnum`}>{hours(e)}</p>
        <h1 id="next-title" className={home.title}>
          {e.title}
        </h1>
        <p className={home.where}>
          {[place(e), seriesLine(e)].filter(Boolean).join(" · ")}
        </p>
        <Facts e={e} />
        {ra && (
          <div className={home.actions}>
            <a href={ra} {...EXTERNAL} className={home.ghost}>
              RA listing <Arrow />
            </a>
          </div>
        )}
      </div>
      {e.flyer && <Flyer src={e.flyer} alt={`${e.title} flyer`} className={home.flyer} />}
    </section>
  );
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const events = getEvents();
  const i = events.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const e = events[i];
  const older = events[i - 1];
  const newer = events[i + 1];
  const isNext = events.find((x) => x.upcoming)?.slug === e.slug;

  return (
    <div className={home.page} style={{ ["--glow" as string]: e.glow ?? "#ffffff" }}>
      <Nav />
      <main id="content">
        {/* schema.org MusicEvent, so search engines can list the night with its date and venue */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd(e, SITE_URL)).replace(/</g, "\\u003c") }}
        />
        {e.upcoming ? (
          <>
            <NextHero e={e} kicker={isNext ? "Our next event" : "Coming up"} />
            <Timetable e={e} />
          </>
        ) : (
          <PastHero e={e} />
        )}

        <section className={s.lineup} aria-labelledby="lineup">
          <h2 id="lineup" className={home.listHead}>
            Lineup
          </h2>
          {e.upcoming && <Facts e={e} about={false} />}
          <div className={s.rooms}>
            {e.rooms.map((r, j) => (
              <div key={r.name ?? j} className={s.room} style={{ ["--glow" as string]: r.glow ?? e.glow }}>
                {(r.name || r.room) && (
                  <header className={s.roomHead}>
                    {/* an upcoming night already has its parts, hours and rooms on the timetable above */}
                    {e.upcoming ? (
                      <h3 className={s.roomName}>{r.name ?? e.title}</h3>
                    ) : (
                      <>
                        <h3>
                          <Flaps text={r.name ?? e.title} size="board" still />
                        </h3>
                        <p className="label tnum">
                          {[r.room, r.start && (r.end ? `${r.start} to ${r.end}` : `from ${r.start}`), r.note]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </>
                    )}
                  </header>
                )}
                <ul>
                  {r.lineup.map((a) => (
                    <li key={a.name} className={e.headliners.includes(a.name) ? s.headliner : undefined}>
                      <ArtistName a={a} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* no empty Photos section before the night; afterwards a missing set shows [TBC] */}
        {(e.photos?.length || !e.upcoming) && (
          <section className={s.photos} aria-labelledby="photos">
            <h2 id="photos" className={home.listHead}>
              Photos
            </h2>
            {e.photos?.length ? (
              <div className={s.photoGrid}>
                {e.photos.map((src) => (
                  <img key={src} src={src} alt={`${e.title}, ${e.venue}`} loading="lazy" />
                ))}
              </div>
            ) : (
              <p className={`${s.empty} tbc`}>Official photos {TBC}</p>
            )}
          </section>
        )}

        <nav className={s.pager} aria-label="Other nights">
          {older ? (
            <a href={`/events/${older.slug}`}>
              <span className="label">Earlier</span>
              {older.title}
            </a>
          ) : (
            <span />
          )}
          {newer ? (
            <a href={`/events/${newer.slug}`} className={s.right}>
              <span className="label">Later</span>
              {newer.title}
            </a>
          ) : (
            <a href="/#archive" className={s.right}>
              <span className="label">Past events</span>
              All nights
            </a>
          )}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
