import s from "@/app/home.module.css";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Flaps } from "@/components/Flaps";
import { Flyer } from "@/components/Flyer";
import { Lasers } from "@/components/Lasers";
import { StaleGuard } from "@/components/StaleGuard";
import { type AAAEvent, CROWD_PHOTO } from "@/lib/events";
import { hours, longDate, parts, place, seriesLine, TBC } from "@/lib/format";
import { EXTERNAL } from "@/lib/site";

// Two parts with their own colours: both flyers side by side, one laser rig split between them.
const pairOf = (e: AAAEvent) => (e.rooms.length === 2 && e.rooms.every((r) => r.glow) ? e.rooms : null);

function Tickets({ e }: { e: AAAEvent }) {
  if (!e.tickets?.length) return <span className={`${s.cta} tbc`}>Tickets {TBC}</span>;
  return (
    <>
      {e.tickets.map((t, i) => (
        <a key={t.url} href={t.url} {...EXTERNAL} className={i === 0 ? s.cta : s.ghost}>
          Tickets on {t.label} <Arrow />
        </a>
      ))}
    </>
  );
}

// The hero of an upcoming event, on the home page and on the event's own page. The build
// decides what is upcoming; StaleGuard hides the tickets in the browser once the date passes,
// in case the site has not been rebuilt since.
export function NextHero({ e, kicker, more }: { e: AAAEvent; kicker: string; more?: boolean }) {
  const p = parts(e);
  const pair = pairOf(e);
  return (
    <section
      id="next"
      className={`${s.hero} ${pair ? s.heroPair : ""}`}
      aria-labelledby="next-title"
      style={pair ? { ["--glow" as string]: pair[0].glow, ["--glow2" as string]: pair[1].glow } : undefined}
    >
      <StaleGuard date={e.date} />
      <img src={e.cover ?? CROWD_PHOTO} alt="" className={`${s.photo} ${s.faded}`} fetchPriority="high" />
      <div className={s.shade} aria-hidden />
      {pair ? (
        <Lasers
          colors={[pair[0].glow!, pair[1].glow!]}
          origin={[0.72, 1.04]}
          mobileOrigin={[0.5, 1.01]}
          beams={11}
          className={s.lasers}
        />
      ) : (
        <Lasers color={e.glow} origin={[0.74, 1.04]} className={s.lasers} />
      )}
      <div className={s.haze} aria-hidden />

      <div className={s.heroText}>
        <p className={`${s.kicker} ${s.live} upcomingOnly`}>{kicker}</p>
        <p className={`${s.kicker} pastOnly`}>This night has happened</p>
        <Flaps text={[p.weekday, p.day, p.month].filter(Boolean).join(" ")} size="xl" />
        {/* a pair carries each part's hours in its flyer captions; a single night shows them here */}
        {!pair && <p className={`${s.dateSub} tnum`}>{hours(e)}</p>}
        <h1 id="next-title" className={s.title}>
          {e.title}
        </h1>
        <p className={s.where}>
          {[place(e), seriesLine(e)].filter(Boolean).join(" · ")}
        </p>
        {e.about && <p className={s.about}>{e.about}</p>}
        <div className={`${s.actions} upcomingOnly`}>
          <Tickets e={e} />
        </div>
        {more && (
          // client-side navigation, landing on what the hero has not shown yet; the slug is
          // encoded so a file name can never smuggle anything into the URL
          <Link href={`/events/${encodeURIComponent(e.slug)}#lineup`} className={s.more}>
            The night in full
          </Link>
        )}
      </div>

      {pair ? (
        <div className={s.flyers}>
          {pair.map((r, i) => {
            const src = r.flyer ?? (i === 0 ? e.flyer : undefined);
            return (
              <figure key={r.name ?? i} className={s.pairItem}>
                {src ? (
                  <Flyer src={src} alt={`${e.title}, ${r.name} flyer`} className={s.pairFlyer} />
                ) : (
                  <div className={`${s.pairFlyer} ${s.flyerTbc} tbc`}>
                    {r.name} flyer {TBC}
                  </div>
                )}
                {/* two lines, so the hours never break in the middle */}
                <figcaption className="label tnum">
                  <span>{r.name}</span>
                  {r.start && <span>{r.end ? `${r.start} to ${r.end}` : `from ${r.start}`}</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>
      ) : (
        e.flyer && <Flyer src={e.flyer} alt={`${e.title} flyer`} className={s.flyer} />
      )}
    </section>
  );
}

// The departures board: one line per part of the night, read like a flight:
// start - end - part - destination. Later nights follow as one line each.
export function Timetable({ e, later = [] }: { e: AAAEvent; later?: AAAEvent[] }) {
  const notes = e.rooms.filter((r) => r.note);
  // every part name padded to the longest one, so the hyphens and the venue line up
  const partWidth = Math.max(...e.rooms.map((r) => (r.name ?? e.title).length));
  return (
    <section className={s.board} aria-labelledby="board-title">
      <h2 id="board-title" className={s.boardTitle}>
        Timetable
        <span className="label">{longDate(e)}</span>
      </h2>
      <ul>
        {e.rooms.map((r, i) => (
          <li key={r.name ?? i} className={s.row}>
            <span className={`${s.group} ${s.times}`}>
              {r.start ? <Flaps text={r.start} size="board" delay={i * 4} /> : <span className="tbc">{TBC}</span>}
              <span className={s.sep} aria-hidden>
                -
              </span>
              <span className="sr-only">to</span>
              {r.end ? <Flaps text={r.end} size="board" delay={i * 4 + 1} /> : <span className="tbc">{TBC}</span>}
            </span>
            <span className={`${s.sep} ${s.joint}`} aria-hidden>
              -
            </span>
            <span className={s.group}>
              <Flaps text={r.name ?? e.title} size="board" width={partWidth} delay={i * 4 + 2} />
              <span className={s.sep} aria-hidden>
                -
              </span>
              <span className="sr-only">at</span>
              <Flaps text={e.venue} size="board" delay={i * 4 + 3} />
            </span>
            {r.room && <span className={`${s.room} label`}>{r.room}</span>}
          </li>
        ))}
        {later.map((x) => {
          const d = parts(x);
          return (
            <li key={x.slug}>
              <a href={`/events/${x.slug}`} className={`${s.row} ${s.later}`}>
                <span className="tnum">
                  {d.day} {d.month.toUpperCase()}
                </span>
                <span className={s.sep} aria-hidden>
                  -
                </span>
                <strong>{x.title}</strong>
                <span className={s.sep} aria-hidden>
                  -
                </span>
                <span>{place(x)}</span>
                <Arrow />
              </a>
            </li>
          );
        })}
      </ul>
      <div className={`${s.boardFoot} upcomingOnly`}>
        <Tickets e={e} />
        {notes.map((r) => (
          <p key={r.name} className="label">
            {r.name}: {r.note}
          </p>
        ))}
      </div>
    </section>
  );
}
