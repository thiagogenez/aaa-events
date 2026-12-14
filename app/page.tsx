import { NextHero, Timetable } from "@/components/NextEvent";
import { Footer, Nav } from "@/components/Site";
import { CROWD_PHOTO, getEvents } from "@/lib/events";
import { parts, place, TBC } from "@/lib/format";
import s from "./home.module.css";

export default function Home() {
  const events = getEvents();
  const upcoming = events.filter((e) => e.upcoming);
  const next = upcoming[0];
  const past = events.filter((e) => !e.upcoming).reverse();

  return (
    <div className={s.page} style={{ ["--glow" as string]: next?.glow ?? "#ffffff" }}>
      <Nav />
      <main id="content">
        {next ? (
          <>
            <NextHero e={next} kicker="Our next event" more />
            <Timetable e={next} later={upcoming.slice(1)} />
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

        <section id="archive" className={s.archive} aria-labelledby="archive-title">
          <div className={s.archiveHead}>
            <h2 id="archive-title">Past events</h2>
            <p className="label tnum">
              {past.length} nights since {past.at(-1)?.date.slice(0, 4)}
            </p>
          </div>
          <ul className={s.grid}>
            {past.map((e, i) => {
              const d = parts(e);
              return (
                <li key={e.slug}>
                  <a href={`/events/${e.slug}`} className={s.card}>
                    <span className={s.slab} style={{ ["--glow" as string]: e.glow }}>
                      {e.flyer && (
                        <img src={e.flyer} alt="" className={s.slabFlyer} loading={i < 5 ? "eager" : "lazy"} />
                      )}
                      <span className={`${s.slabDay} tnum`}>{d.day}</span>
                      <span className={`${s.slabWhen} label tnum`}>
                        {d.month} {d.year}
                      </span>
                    </span>
                    <span className={s.cardTitle}>{e.title}</span>
                    <span className={s.cardPlace}>{place(e)}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
