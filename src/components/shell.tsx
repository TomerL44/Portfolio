"use client";

import { useEffect, useRef, useState } from "react";
import { sections, site, type SectionId } from "@/lib/data";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function useClock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setTime(`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/** Tracks which section sits in the middle band of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<SectionId>("top");
  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

/** Adds .is-visible to every .reveal element as it scrolls into view. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Thin bar under the status bar; scaleX follows scroll progress. */
function ScrollProgress() {
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="progress" aria-hidden="true">
      <span ref={bar} />
    </div>
  );
}

/** Status bar, scroll progress and side rail — the fixed "terminal chrome". */
export function Shell() {
  const time = useClock();
  const active = useActiveSection();
  useReveal();
  const path = sections.find((s) => s.id === active)?.path ?? "~/";

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <header className="statusbar">
        <a className="statusbar__left" href="#top" aria-label="Back to top">
          <span className="dot" aria-hidden="true" />
          <span className="statusbar__user">
            {site.user}@{site.host}:
          </span>
          <span className="g">{path}</span>
          <span className="caret" aria-hidden="true" />
        </a>
        <div className="statusbar__right">
          <span className="statusbar__session">
            <span className="faint">SESSION</span> <span className="g">active</span>
          </span>
          <span className="statusbar__div" aria-hidden="true" />
          <time className="statusbar__clock" suppressHydrationWarning>
            {time}
          </time>
        </div>
      </header>
      <ScrollProgress />
      <nav className="rail" aria-label="Sections">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`rail__item${active === s.id ? " is-active" : ""}`}
            aria-current={active === s.id ? "location" : undefined}
          >
            <span className="rail__num">{s.index}</span> {s.label}
          </a>
        ))}
      </nav>
    </>
  );
}
