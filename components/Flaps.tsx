"use client";

import { useEffect, useRef, useState } from "react";
import s from "./Flaps.module.css";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

// Split-flap text: each character sits in its own cell and cycles before settling. Like a
// departures board refreshing, every flap on the page flips again on the turn of each minute,
// but only while it is on screen and the tab is visible. Reduced motion never animates.
type Props = {
  text: string;
  size?: "xl" | "lg" | "md" | "sm" | "board";
  delay?: number;
  /** Pad with blank tiles to this many cells, so fields line up in columns like a real board. */
  width?: number;
  /** Never flip: a settled board, for nights that have happened. */
  still?: boolean;
};

const BLANK = "\u00a0";

export function Flaps({ text, size = "md", delay = 0, width = 0, still = false }: Props) {
  const final = text.toUpperCase().padEnd(width, BLANK);
  const [shown, setShown] = useState(final);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (still || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let spin = 0;
    let visible = true;
    const flip = () => {
      window.clearInterval(spin);
      let tick = 0;
      spin = window.setInterval(() => {
        tick++;
        setShown(
          [...final]
            .map((c, i) => (c === " " || c === BLANK || tick > i * 1.5 + 8 + delay ? c : GLYPHS[(tick * 7 + i * 13) % GLYPHS.length]))
            .join(""),
        );
        if (tick > final.length * 1.5 + 10 + delay) window.clearInterval(spin);
      }, 45);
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
    flip();
    return () => {
      window.clearInterval(spin);
      window.clearTimeout(first);
      window.clearInterval(every);
      io.disconnect();
    };
  }, [final, delay, still]);

  return (
    <span ref={ref} className={`${s.flaps} ${s[size]}`}>
      <span className="sr-only">{text}</span>
      {[...shown].map((c, i) => (
        <span key={i} className={c === " " ? s.gap : s.cell} aria-hidden>
          {c}
        </span>
      ))}
    </span>
  );
}
