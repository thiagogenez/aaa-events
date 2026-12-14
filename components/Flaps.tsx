"use client";

import { useEffect, useRef, useState } from "react";
import s from "./Flaps.module.css";

// Split-flap text, as on a departures board. Each cell turns on its own drum: digits through
// digits, letters through letters, anything else never moves. The cells start in reading order,
// so the board updates as a wave, and each change drops the old top half like a real flap.
// Every flap on the page flips again on the turn of each minute, but only while it is on
// screen and the tab is visible. Reduced motion never animates.
type Props = {
  text: string;
  size?: "xl" | "lg" | "md" | "sm" | "board";
  delay?: number;
  /** Pad with blank tiles to this many cells, so fields line up in columns like a real board. */
  width?: number;
  /** Never flip: a settled board, for nights that have happened. */
  still?: boolean;
};

const BLANK = " ";
const DIGITS = "0123456789";
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const STEPS = 4; // glyphs shown before each cell lands
const STEP_MS = 60;
const STAGGER_MS = 40; // between neighbouring cells
const DELAY_MS = 60; // per unit of `delay`, so later rows of a board follow earlier ones

// The glyphs a cell shows on its way to `c`, ending on `c`.
function drum(c: string) {
  const set = DIGITS.includes(c) ? DIGITS : LETTERS.includes(c) ? LETTERS : "";
  const at = set.indexOf(c);
  if (at < 0) return [c];
  return Array.from({ length: STEPS + 1 }, (_, k) => set[(at - STEPS + k + set.length) % set.length]);
}

export function Flaps({ text, size = "md", delay = 0, width = 0, still = false }: Props) {
  const final = text.toUpperCase().padEnd(width, BLANK);
  // elapsed ms of the current flip; Infinity means settled
  const [t, setT] = useState(Infinity);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (still || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const end = delay * DELAY_MS + final.length * STAGGER_MS + STEPS * STEP_MS;
    let raf = 0;
    let visible = true;
    const flip = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      const loop = (now: number) => {
        const e = now - t0;
        setT(e < end ? e : Infinity);
        if (e < end) raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    if (ref.current) io.observe(ref.current);
    let every = 0;
    const onMinute = () => visible && document.visibilityState === "visible" && flip();
    // wait for the next whole minute, then every 60s, so all flaps on the page flip together
    const first = window.setTimeout(() => {
      onMinute();
      every = window.setInterval(onMinute, 60_000);
    }, 60_000 - (Date.now() % 60_000));
    if (document.visibilityState === "visible") flip();
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(first);
      window.clearInterval(every);
      io.disconnect();
    };
  }, [final, delay, still]);

  return (
    <span ref={ref} className={`${s.flaps} ${s[size]}`}>
      <span className="sr-only">{text}</span>
      {[...final].map((c, i) => {
        if (c === " ") return <span key={i} className={s.gap} aria-hidden />;
        const d = drum(c);
        const step = Math.max(0, Math.min(STEPS, Math.floor((t - delay * DELAY_MS - i * STAGGER_MS) / STEP_MS)));
        const moving = t !== Infinity && d.length > 1 && step > 0;
        return (
          <span key={i} className={s.cell} aria-hidden>
            {d[Math.min(step, d.length - 1)]}
            {/* the previous glyph's top half, falling; keyed by step so each change replays it */}
            {moving && (
              <span key={step} className={s.fall}>
                {d[step - 1]}
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
