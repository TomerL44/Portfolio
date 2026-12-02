"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { bootLines, site } from "@/lib/data";

const LINE_MS = 170;

/**
 * First-visit boot sequence. Hidden by CSS unless <html> has .booting
 * (set by the pre-paint script in layout.tsx), so it never flashes on
 * return visits or without JavaScript.
 */
export function BootScreen() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"run" | "exit" | "gone">("run");
  const finished = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    setCount(bootLines.length);
    setPhase("exit");
    try {
      sessionStorage.setItem("booted", "1");
    } catch {}
    document.documentElement.classList.remove("booting");
    window.setTimeout(() => setPhase("gone"), 600);
  }, []);

  useEffect(() => {
    if (!document.documentElement.classList.contains("booting")) {
      finished.current = true;
      // Return visit: the overlay is already hidden by CSS; drop it from the DOM.
      const id = window.setTimeout(() => setPhase("gone"), 0);
      return () => window.clearTimeout(id);
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduce ? 40 : LINE_MS;
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setCount(n);
      if (n >= bootLines.length) {
        window.clearInterval(id);
        window.setTimeout(finish, reduce ? 100 : 420);
      }
    }, step);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish]);

  if (phase === "gone") return null;

  const progress = count / bootLines.length;
  const done = count >= bootLines.length;

  return (
    <div
      className={`boot${phase === "exit" ? " is-done" : ""}`}
      onClick={finish}
      role="status"
      aria-label="Loading portfolio, click to skip"
    >
      <div className="boot__box">
        <p className="boot__head">
          {site.user}-os v{site.version} · boot
        </p>
        <ol className="boot__log">
          {bootLines.slice(0, count).map((line) => (
            <li key={line}>
              <span className="g">{line.slice(0, 6)}</span>
              {line.slice(6)}
            </li>
          ))}
        </ol>
        <div className="boot__bar">
          <span style={{ width: `${progress * 100}%` }} />
        </div>
        <p className="boot__status">
          {done ? "ready" : `booting ${Math.round(progress * 100)}%`}
          <span className="caret" aria-hidden="true" />
          <span className="boot__skip">click to skip</span>
        </p>
      </div>
    </div>
  );
}
