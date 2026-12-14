import { Arrow } from "@/components/Arrow";
import { Flaps } from "@/components/Flaps";
import { Flyer } from "@/components/Flyer";
import { Lasers } from "@/components/Lasers";
import { ArtistName } from "@/components/Lineup";
import { Footer, Nav } from "@/components/Site";
import { type AAAEvent, CROWD_PHOTO, getEvents } from "@/lib/events";
import { parts, place, TBC } from "@/lib/format";
import s from "./home.module.css";

export default function Home() {
  const events = getEvents();
  const upcoming = events.filter((e) => e.upcoming);
  const next = upcoming[0];
  const later = upcoming.slice(1);
  const past = events.filter((e) => !e.upcoming).reverse();
  const p = next && parts(next);
  // Two parts with their own colours: both flyers side by side, lasers split between them.
  const pair = next && next.rooms.length === 2 && next.rooms.every((r) => r.glow) ? next.rooms : null;

  return (
    <div className={s.page} style={{ ["--glow" as string]: next?.glow ?? "#ffffff" }}>
      <Nav />

      <section
        id="next"
        className={`${s.hero} ${pair ? s.heroPair : ""}`}
        aria-labelledby="next-title"
        style={pair ? { ["--glow" as string]: pair[0].glow, ["--glow2" as string]: pair[1].glow } : undefined}
      >
        <img src={next?.cover ?? CROWD_PHOTO} alt="" className={s.photo} />
        <div className={s.shade} aria-hidden />
        {next &&
          (pair ? (
            <Lasers colors={[pair[0].glow!, pair[1].glow!]} origin={[0.72, 1.04]} beams={11} className={s.lasers} />
          ) : (
            <Lasers color={next.glow} origin={[0.74, 1.04]} className={s.lasers} />
          ))}
        <div className={s.haze} aria-hidden />

        {next && p ? (
          <>
            <div className={s.heroText}>
              <p className={s.kicker}>Our next event</p>
              <Flaps text={`${p.day} ${p.month}`} size="xl" />
              <p className={`${s.dateSub} label tnum`}>
                {p.weekday} {p.year} · {next.start && next.end ? `${next.start} to ${next.end}` : TBC}
              </p>
              <h1 id="next-title" className={s.title}>
                {next.title}
              </h1>
              <p className={s.where}>
                {place(next)} · {next.series}
              </p>
              <div className={s.actions}>
                {next.tickets?.length ? (
                  next.tickets.map((t, i) => (
                    <a key={t.url} href={t.url} className={i === 0 ? s.cta : s.ghost}>
                      Tickets on {t.label} <Arrow />
                    </a>
                  ))
                ) : (
                  <span className={`${s.cta} tbc`}>Tickets {TBC}</span>
                )}
                <a href={`/events/${next.slug}`} className={s.ghost}>
                  The night in full
                </a>
              </div>
            </div>
            {pair ? (
              <div className={s.flyers}>
                {pair.map((r, i) => {
                  const src = r.flyer ?? (i === 0 ? next.flyer : undefined);
                  return (
                    <figure key={r.name} className={s.pairItem}>
                      {src ? (
                        <Flyer src={src} alt={`${next.title}, ${r.name} flyer`} className={s.pairFlyer} />
                      ) : (
                        <div className={`${s.pairFlyer} ${s.flyerTbc} tbc`}>
                          {r.name} flyer {TBC}
                        </div>
                      )}
                      <figcaption className="label tnum">
                        {r.name}
                        {r.start && ` · ${r.start}${r.end ? ` to ${r.end}` : ""}`}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            ) : (
              next.flyer && <Flyer src={next.flyer} alt={`${next.title} flyer`} className={s.flyer} />
            )}
          </>
        ) : (
          <div className={s.heroText}>
            <p className={s.kicker}>Our next event</p>
            <h1 id="next-title" className={`${s.title} tbc`}>
              {TBC}
            </h1>
          </div>
        )}
      </section>

      {next && <Board next={next} later={later} />}

      <section id="archive" className={s.archive} aria-labelledby="archive-title">
        <div className={s.archiveHead}>
          <h2 id="archive-title">Past events</h2>
          <p className="label tnum">
            {past.length} nights since {past.at(-1)?.date.slice(0, 4)}
          </p>
        </div>
        <ul className={s.grid}>
          {past.map((e) => {
            const d = parts(e);
            return (
              <li key={e.slug}>
                <a href={`/events/${e.slug}`} className={s.card}>
                  <span className={s.slab} style={{ ["--glow" as string]: e.glow }}>
                    {e.flyer && <img src={e.flyer} alt="" className={s.slabFlyer} loading="lazy" />}
                    <span className={`${s.slabDay} tnum`}>{d.day}</span>
                    <span className="label tnum">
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

      <Footer />
    </div>
  );
}

// The departures board: each part of the next night is a row, then any later nights.
function Board({ next, later }: { next: AAAEvent; later: AAAEvent[] }) {
  return (
    <section className={s.board} aria-labelledby="board-title">
      <h2 id="board-title" className={s.boardTitle}>
        Timetable
        <span className="label">{place(next)}</span>
      </h2>
      <div className={`${s.row} ${s.head} label`} aria-hidden>
        <span>Time</span>
        <span>Part</span>
        <span>Room</span>
        <span>Lineup</span>
        <span>Ticket</span>
      </div>
      {next.rooms.map((r, i) => (
        <div key={r.name ?? i} className={s.row}>
          <span className={`${s.time} tnum`}>
            {r.start ? <Flaps text={r.start} size="sm" delay={i * 4} /> : <span className="tbc">{TBC}</span>}
            {r.end && <small className="label">to {r.end}</small>}
          </span>
          <span className={s.part}>
            <Flaps text={r.name ?? next.title} size="sm" delay={i * 4 + 2} />
          </span>
          <span className={s.room}>{r.room ?? next.venue}</span>
          <span className={s.lineup}>
            {r.lineup.map((a, j) => (
              <span key={a.name}>
                {j > 0 && <span aria-hidden> · </span>}
                <ArtistName a={a} className={s.nowrap} />
              </span>
            ))}
          </span>
          <span className={s.status}>{r.note ?? (i === 0 ? "Main event" : "")}</span>
        </div>
      ))}
      {later.map((e) => {
        const d = parts(e);
        return (
          <a key={e.slug} href={`/events/${e.slug}`} className={`${s.row} ${s.later}`}>
            <span className="tnum">
              {d.day} {d.month.toUpperCase()}
            </span>
            <span className={s.part}>{e.title}</span>
            <span className={s.room}>{place(e)}</span>
            <span className={s.lineup}>{e.headliners.join(", ") || TBC}</span>
            <span className={s.status}>
              Details <Arrow />
            </span>
          </a>
        );
      })}
    </section>
  );
}
