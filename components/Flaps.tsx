"use client";

import { useEffect, useState } from "react";
import s from "./Flaps.module.css";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

// Split-flap text: each character sits in its own cell and cycles before settling.
export function Flaps({ text, size = "md", delay = 0 }: { text: string; size?: "xl" | "md" | "sm"; delay?: number }) {
  const final = text.toUpperCase();
  const [shown, setShown] = useState(final);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    const id = window.setInterval(() => {
      tick++;
      setShown(
        [...final]
          .map((c, i) => (c === " " || tick > i * 1.5 + 8 + delay ? c : GLYPHS[(tick * 7 + i * 13) % GLYPHS.length]))
          .join(""),
      );
      if (tick > final.length * 1.5 + 10 + delay) window.clearInterval(id);
    }, 45);
    return () => window.clearInterval(id);
  }, [final, delay]);

  return (
    <span className={`${s.flaps} ${s[size]}`} aria-label={text}>
      {[...shown].map((c, i) => (
        <span key={i} className={c === " " ? s.gap : s.cell} aria-hidden>
          {c}
        </span>
      ))}
    </span>
  );
}
