"use client";

import { useEffect, useRef } from "react";

type Props = {
  color?: string;
  /** Two colours: beams pointing left take the first, beams pointing right the second. */
  colors?: [string, string];
  origin?: [number, number];
  /** Where the beams start on narrow screens (under 800px), when the layout stacks. */
  mobileOrigin?: [number, number];
  beams?: number;
  className?: string;
};

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// A laser fan seen through haze: thin hot cores, soft bloom, light that fades with distance,
// a slow scan with the odd flicker. Canvas, additive blending, paused off-screen.
// Reduced motion draws one still frame. With `colors`, a beam changes colour as the sweep
// carries it across the middle, so each side of the stage has its own light.
export function Lasers({ color = "#ffffff", colors, origin = [0.5, 1.02], mobileOrigin, beams = 9, className }: Props) {
  const [left, right] = colors ?? [color, color];
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = rgb(left);
    const z = rgb(right);
    // m = 0 is fully the left colour, 1 fully the right; a short blend around vertical
    const mix = (m: number) => a.map((v, k) => Math.round(v + (z[k] - v) * m));
    let w = 0;
    let h = 0;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw(2600);
    };

    const draw = (t: number) => {
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const [fx, fy] = mobileOrigin && w < 800 ? mobileOrigin : origin;
      const ox = fx * w;
      const oy = fy * h;
      const len = Math.hypot(w, h) * 1.2;
      const sweep = Math.sin(t / 5200) * 0.32;

      for (let i = 0; i < beams; i++) {
        const spread = (i / (beams - 1) - 0.5) * 1.5;
        const angle = -Math.PI / 2 + spread + sweep * (1 - Math.abs(spread));
        const flicker = 0.75 + 0.25 * Math.sin(t / 90 + i * 1.7) * Math.sin(t / 370 + i);
        const dx = Math.cos(angle);
        const m = Math.min(1, Math.max(0, (dx + 0.12) / 0.24));
        const [r, g, b] = mix(m * m * (3 - 2 * m));
        const ex = ox + dx * len;
        const ey = oy + Math.sin(angle) * len;
        const grad = ctx.createLinearGradient(ox, oy, ex, ey);
        grad.addColorStop(0, `rgba(${r},${g},${b},${0.9 * flicker})`);
        grad.addColorStop(0.35, `rgba(${r},${g},${b},${0.35 * flicker})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.strokeStyle = grad;
        // bloom, then haze, then the hot core
        for (const [width, alpha] of [
          [18, 0.07],
          [5, 0.22],
          [1.4, 1],
        ] as const) {
          ctx.globalAlpha = alpha;
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        }
      }
      // the source: a hot spot where the beams leave the projector
      ctx.globalAlpha = 1;
      const [r, g, b] = mix(0.5);
      const spot = ctx.createRadialGradient(ox, oy, 0, ox, oy, 140);
      spot.addColorStop(0, `rgba(${r},${g},${b},0.55)`);
      spot.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = spot;
      ctx.fillRect(ox - 140, oy - 140, 280, 280);
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // off screen, stop asking for frames at all; start again when it comes back
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    if (still) draw(2600);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [left, right, origin, mobileOrigin, beams]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
