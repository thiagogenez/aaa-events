import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Flyer } from "@/components/Flyer";
import { Lasers } from "@/components/Lasers";
import { ArtistName } from "@/components/Lineup";
import { Footer, Nav } from "@/components/Site";
import { CROWD_PHOTO, getEvents } from "@/lib/events";
import { credit, hours, parts, place, TBC } from "@/lib/format";
import home from "../../home.module.css";
import s from "./event.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = getEvents().find((x) => x.slug === slug);
  return { title: e ? `${e.title} · AAA Events` : "AAA Events" };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const events = getEvents();
  const i = events.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const e = events[i];
  const p = parts(e);
  const older = events[i - 1];
  const newer = events[i + 1];
  const isNext = events.find((x) => x.upcoming)?.slug === e.slug;
  const ra = e.sources.find((u) => u.includes("ra.co"));

  return (
    <div className={home.page} style={{ ["--glow" as string]: e.glow ?? "#ffffff" }}>
      <Nav />

      <section className={`${home.hero} ${s.hero}`} aria-labelledby="title">
        <img src={e.cover ?? CROWD_PHOTO} alt="" className={home.photo} />
        <div className={home.shade} aria-hidden />
        {e.upcoming && <Lasers color={e.glow} origin={[0.74, 1.04]} className={home.lasers} />}
        <div className={home.haze} aria-hidden />
        <div className={home.heroText}>
          <p className={`${home.date} tnum`} aria-label={`${p.weekday ?? ""} ${p.day} ${p.month} ${p.year}`}>
            {p.day}.{p.monthNum}
          </p>
          <p className={`${home.dateSub} label tnum`}>
            {isNext ? "Our next event" : e.upcoming ? "Coming up" : "Played"} · {p.weekday} {p.year} · {hours(e)}
          </p>
          <h1 id="title" className={home.title}>
            {e.title}
          </h1>
          <p className={home.where}>
            {place(e)} · {e.series}
            {e.festival ? ` · ${e.festival}` : ""}
          </p>
          <dl className={s.facts}>
            <div>
              <dt className="label">Presented by</dt>
              <dd>{credit(e)}</dd>
            </div>
            {e.free && (
              <div>
                <dt className="label">Entry</dt>
                <dd>Free</dd>
              </div>
            )}
            {e.about && (
              <div className={s.wide}>
                <dt className="label">The night</dt>
                <dd>{e.about}</dd>
              </div>
            )}
          </dl>
          <div className={home.actions}>
            {e.upcoming && (
              e.tickets?.length ? (
                e.tickets.map((t, i) => (
                  <a key={t.url} href={t.url} className={i === 0 ? home.cta : home.ghost}>
                    Tickets on {t.label} <Arrow />
                  </a>
                ))
              ) : (
                <span className={`${home.cta} tbc`}>Tickets {TBC}</span>
              )
            )}
            {!e.upcoming && ra && (
              <a href={ra} className={home.ghost}>
                RA listing <Arrow />
              </a>
            )}
          </div>
        </div>
        {e.flyer && <Flyer src={e.flyer} alt={`${e.title} flyer`} className={home.flyer} />}
      </section>

      <section className={s.lineup} aria-labelledby="lineup">
        <h2 id="lineup" className={home.listHead}>
          Lineup
        </h2>
        <div className={s.rooms}>
          {e.rooms.map((r) => (
            <div key={r.name ?? "main"} className={s.room}>
              {(r.name || r.room) && (
                <h3 className="label">
                  {[r.name, r.room, r.start && (r.end ? `${r.start} to ${r.end}` : `from ${r.start}`)].filter(Boolean).join(" · ")}
                  {r.note && <span className={s.roomNote}>{r.note}</span>}
                </h3>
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
        <p className={s.note}>
          Underlined names are on the AAA Artists roster. <span className="ra">RA</span> opens the artist&apos;s RA
          profile.
        </p>
      </section>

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
          <p className={`${s.empty} tbc`}>{e.upcoming ? "Photos go up after the night." : `Official photos ${TBC}`}</p>
        )}
      </section>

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
            <span className="label">Archive</span>
            All nights
          </a>
        )}
      </nav>

      <Footer />
    </div>
  );
}
