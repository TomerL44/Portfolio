"use client";

import { useEffect, useRef } from "react";

const GAP = 22;
const BASE_SIZE = 1.2;
const RADIUS = GAP * 3.2;

/**
 * Fixed background: a grid of dim dots. Around the pointer a halo forms —
 * dots grow and turn blue with radial falloff, like a flashlight.
 * Hovering a project row widens and brightens the halo.
 */
export function DotGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    // target + eased pointer position and halo strength
    const target = { x: -9999, y: -9999, boost: 0, on: 0 };
    const cur = { x: -9999, y: -9999, boost: 0, on: 0 };
    let raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.075)";
      const ox = (w % GAP) / 2;
      const oy = (h % GAP) / 2;
      for (let y = oy; y < h; y += GAP) {
        for (let x = ox; x < w; x += GAP) {
          ctx.fillRect(x - BASE_SIZE / 2, y - BASE_SIZE / 2, BASE_SIZE, BASE_SIZE);
        }
      }
      if (cur.on < 0.01) return;

      const r = RADIUS * (1 + cur.boost * 0.6);
      const x0 = Math.floor((cur.x - r - ox) / GAP) * GAP + ox;
      const y0 = Math.floor((cur.y - r - oy) / GAP) * GAP + oy;
      for (let y = y0; y <= cur.y + r; y += GAP) {
        for (let x = x0; x <= cur.x + r; x += GAP) {
          const d = Math.hypot(x - cur.x, y - cur.y);
          if (d > r) continue;
          const t = 1 - d / r;
          const k = t * t * cur.on;
          const s = BASE_SIZE + k * (2.4 + cur.boost);
          ctx.fillStyle = `rgba(124, 196, 255,${(0.12 + k * (0.7 + cur.boost * 0.2)).toFixed(3)})`;
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
    };

    const loop = () => {
      const e = 0.2;
      cur.x += (target.x - cur.x) * e;
      cur.y += (target.y - cur.y) * e;
      cur.boost += (target.boost - cur.boost) * 0.12;
      cur.on += (target.on - cur.on) * 0.12;
      draw();
      const settled =
        Math.abs(target.x - cur.x) < 0.3 &&
        Math.abs(target.y - cur.y) < 0.3 &&
        Math.abs(target.boost - cur.boost) < 0.01 &&
        Math.abs(target.on - cur.on) < 0.01;
      raf = settled ? 0 : requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse") return;
      if (cur.on < 0.01) {
        cur.x = ev.clientX;
        cur.y = ev.clientY;
      }
      target.x = ev.clientX;
      target.y = ev.clientY;
      target.on = 1;
      const el = ev.target as Element | null;
      target.boost = el?.closest?.(".proj, .link") ? 1 : 0;
      kick();
    };
    const onLeave = () => {
      target.on = 0;
      kick();
    };

    resize();
    window.addEventListener("resize", resize);
    if (finePointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="dotgrid" aria-hidden="true" />;
}
