import { NextHero, Timetable } from "@/components/NextEvent";
import { Footer, Nav } from "@/components/Site";
import { type AAAEvent, CROWD_PHOTO, getEvents } from "@/lib/events";
import { parts, place, TBC } from "@/lib/format";
import { CONTACT_EMAIL, SITE_URL, SOCIALS } from "@/lib/site";
import s from "./home.module.css";

function card(e: AAAEvent, eager: boolean, className?: string) {
  const d = parts(e);
  return (
    <li key={e.slug} className={className}>
      <a href={`/events/${encodeURIComponent(e.slug)}`} className={s.card}>
        <span className={s.slab} style={{ ["--glow" as string]: e.glow }}>
          {e.flyer ? (
            <img src={e.flyer} alt="" className={s.slabFlyer} loading={eager ? "eager" : "lazy"} />
          ) : (
            <span className={`${s.slabNoFlyer} label`}>Flyer {TBC}</span>
          )}
          <span className={`${s.slabDay} tnum ${d.day === TBC ? "tbc" : ""}`}>{d.day}</span>
          <span className={`${s.slabWhen} label tnum`}>
            {d.month} {d.year}
          </span>
        </span>
        <span className={s.cardTitle}>{e.title}</span>
        <span className={s.cardPlace}>{place(e)}</span>
      </a>
    </li>
  );
}

// schema.org Organization: who runs these nights, and where else to find them.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AAA Events",
  legalName: "AAA Artists and Events Ltd",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo-nav.png`,
  email: CONTACT_EMAIL,
  foundingDate: "2024-11",
  sameAs: [...SOCIALS.map((x) => x.href), "https://aaaartists.co"],
};

export default function Home() {
  const events = getEvents();
  const upcoming = events.filter((e) => e.upcoming);
  const next = upcoming[0];
  const past = events.filter((e) => !e.upcoming).reverse();

  return (
    <div className={s.page} style={{ ["--glow" as string]: next?.glow ?? "#ffffff" }}>
      <Nav />
      <main id="content">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        {next ? (
          <>
            <NextHero e={next} kicker="Our next event" more />
            <Timetable e={next} />
          </>
        ) : (
          <section id="next" className={s.hero} aria-labelledby="next-title">
            <img src={CROWD_PHOTO} alt="" className={s.photo} />
            <div className={s.shade} aria-hidden />
            <div className={s.heroText}>
              <p className={s.kicker}>Our next event</p>
              <h1 id="next-title" className={`${s.title} tbc`}>
                {TBC}
              </h1>
            </div>
          </section>
        )}

        {/* the nights after the next one; until one is announced, a [TBC] card holds the place */}
        <section id="coming" className={`${s.archive} ${s.coming}`} aria-labelledby="coming-title">
          <div className={s.archiveHead}>
            <h2 id="coming-title">Coming up</h2>
            <p className="label tnum">
              {upcoming.length > 1
                ? `${upcoming.length - 1} more ${upcoming.length === 2 ? "night" : "nights"}`
                : `Dates ${TBC}`}
            </p>
          </div>
          <ul className={s.grid}>
            {upcoming.length > 1 ? (
              upcoming.slice(1).map((e) => card(e, false))
            ) : (
              <li>
                <div className={s.card}>
                  <span className={s.slab}>
                    <span className={`${s.slabNoFlyer} label`}>Flyer {TBC}</span>
                    <span className={`${s.slabDay} tnum tbc`}>{TBC}</span>
                  </span>
                  <span className={s.cardTitle}>Next night to be announced</span>
                  <span className={s.cardPlace}>{TBC}</span>
                </div>
              </li>
            )}
          </ul>
        </section>

        <section id="archive" className={s.archive} aria-labelledby="archive-title">
          <div className={s.archiveHead}>
            <h2 id="archive-title">Past events</h2>
            <p className="label tnum">
              {past.length} nights since {past.at(-1)?.date.slice(0, 4)}
            </p>
          </div>
          <ul className={s.grid}>{past.slice(0, 5).map((e, i) => card(e, i < 5, i === 4 ? s.wideOnly : undefined))}</ul>
          {/* the newest five fill one row; the rest wait behind a button (four on a phone) */}
          {past.length > 4 && (
            <details className={`${s.allNights} ${past.length === 5 ? s.narrowOnly : ""}`}>
              <summary className={s.ghost}>Show all {past.length} nights</summary>
              <ul className={s.grid}>
                {past[4] && card(past[4], false, s.narrowOnly)}
                {past.slice(5).map((e) => card(e, false))}
              </ul>
            </details>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
