"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "!@#$%^&*{}[]<>/\\|=+~?;:0123456789abcdefABCDEF";
const COLORS = ["#2f3237", "#4a4d53", "#76787d", "#7cc4ff"];
// cumulative weights for COLORS: dark, mid, faint, accent
const WEIGHTS = [0.3, 0.62, 0.84, 1];

interface Particle {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  ch: string;
  color: number;
}

function pick<T>(s: ArrayLike<T>): T {
  return s[Math.floor(Math.random() * s.length)];
}

function pickColor() {
  const r = Math.random();
  return WEIGHTS.findIndex((w) => r <= w);
}

/**
 * The name drawn as huge letters made of constantly scrambling characters.
 * Characters are pushed away from the pointer (leaving an empty ring through
 * which the background dot grid shows) and spring back home afterwards.
 */
export function AsciiName({ lines, label }: { lines: string[]; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    if (!canvas || !hero) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let particles: Particle[] = [];
    let w = 0;
    let h = 0;
    let cell = 12;
    let fontFamily = "monospace";
    const mouse = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let visible = true;
    let ro: ResizeObserver | null = null;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = hero.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fontFamily = getComputedStyle(document.body).fontFamily || "monospace";

      // The name lives in the stage box between the top tags and the info grid.
      const stage = hero.querySelector<HTMLElement>("[data-hero-stage]");
      const padX = Math.max(16, w * 0.05);
      const sr = stage?.getBoundingClientRect();
      let areaTop = sr ? sr.top - rect.top + 8 : h * 0.12;
      const areaBottom = sr ? sr.bottom - rect.top - 8 : h * 0.6;
      areaTop = Math.max(0, areaTop);
      const areaW = w - padX * 2;
      const areaH = areaBottom - areaTop;

      // Fit the font size to the box.
      const off = document.createElement("canvas");
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      const probe = 100;
      octx.font = `800 ${probe}px ${fontFamily}`;
      const widest = Math.max(...lines.map((l) => octx.measureText(l).width));
      const capH = 0.73;
      const gap = 0.16;
      let size = Math.min(
        (areaW / widest) * probe,
        areaH / (lines.length * capH + (lines.length - 1) * gap),
      );
      size = Math.max(40, size);

      cell = Math.min(11, Math.max(6, size / 17));
      const cw = cell * 0.68;
      const chH = cell;

      off.width = Math.ceil(w);
      off.height = Math.ceil(h);
      octx.fillStyle = "#fff";
      octx.textBaseline = "alphabetic";
      octx.textAlign = "center";
      octx.font = `800 ${size}px ${fontFamily}`;
      const blockH = lines.length * capH * size + (lines.length - 1) * gap * size;
      const startY = areaTop + (areaH - blockH) / 2;
      lines.forEach((l, i) => {
        const baseline = startY + capH * size * (i + 1) + gap * size * i;
        octx.fillText(l, w / 2, baseline);
      });

      const img = octx.getImageData(0, 0, off.width, off.height).data;
      const next: Particle[] = [];
      for (let y = chH / 2; y < h; y += chH) {
        for (let x = cw / 2; x < w; x += cw) {
          const i = (Math.floor(y) * off.width + Math.floor(x)) * 4 + 3;
          if (img[i] > 120) {
            next.push({
              hx: x,
              hy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              ch: pick(GLYPHS),
              color: pickColor(),
            });
          }
        }
      }
      particles = next;
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `500 ${cell * 0.92}px ${fontFamily}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let c = 0; c < COLORS.length; c++) {
        ctx.fillStyle = COLORS[c];
        for (const p of particles) {
          if (p.color === c) ctx.fillText(p.ch, p.x, p.y);
        }
      }
    };

    const R = () => Math.max(70, Math.min(140, w * 0.085));

    const step = () => {
      raf = 0;
      if (!visible) return;
      const radius = R();
      for (const p of particles) {
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < radius * radius) {
            const d = Math.sqrt(d2) || 0.001;
            const f = (1 - d / radius) * 5.2;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        p.vx += (p.hx - p.x) * 0.045;
        p.vy += (p.hy - p.y) * 0.045;
        p.vx *= 0.8;
        p.vy *= 0.8;
        p.x += p.vx;
        p.y += p.vy;
        if (Math.random() < 0.035) p.ch = pick(GLYPHS);
        if (Math.random() < 0.002) p.color = pickColor();
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = mouse.y > -40 && mouse.y < h + 40;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") onLeave();
    };

    let resizeTimer = 0;
    let lastW = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const nw = hero.getBoundingClientRect().width;
        // Ignore height-only changes (mobile URL bar) to avoid rebuilding while scrolling.
        if (Math.abs(nw - lastW) < 2 && particles.length) return;
        lastW = nw;
        build();
      }, 120);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduce && !raf) raf = requestAnimationFrame(step);
    });

    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      lastW = hero.getBoundingClientRect().width;
      build();
      if (reduce) return;
      io.observe(hero);
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("pointerup", onUp);
    });
    ro = new ResizeObserver(onResize);
    ro.observe(hero);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      io.disconnect();
      ro?.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [lines]);

  return <canvas ref={ref} className="hero__ascii" role="img" aria-label={label} />;
}
