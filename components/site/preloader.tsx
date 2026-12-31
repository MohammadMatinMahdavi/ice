"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Phase = "show" | "leaving" | "done";

/**
 * Brand intro shown once per full page load. It never waits for images or API
 * calls: fonts plus a short floor, capped at one second so content stays fast.
 */
export function Preloader() {
  const [phase, setPhase] = useState<Phase>("show");

  useEffect(() => {
    let cancelled = false;
    let leaveTimer = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const leave = () => {
      if (cancelled) return;
      setPhase("leaving");
      leaveTimer = window.setTimeout(() => {
        if (!cancelled) setPhase("done");
      }, reduced ? 60 : 500);
    };

    const minimum = new Promise<void>((resolve) => {
      window.setTimeout(resolve, reduced ? 60 : 430);
    });
    const maximum = new Promise<void>((resolve) => {
      window.setTimeout(resolve, reduced ? 120 : 950);
    });
    const fonts = document.fonts?.ready ?? Promise.resolve();

    Promise.race([Promise.all([fonts, minimum]), maximum]).then(leave);

    return () => {
      cancelled = true;
      window.clearTimeout(leaveTimer);
    };
  }, []);

  useEffect(() => {
    if (phase === "done") return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <>
      <noscript>
        <style>{".preloader{display:none!important}"}</style>
      </noscript>
      <div className={`preloader${phase === "leaving" ? " is-leaving" : ""}`} role="status" aria-live="polite" aria-label="در حال آماده‌سازی تجربه پلیکسو">
        <div className="preloader-glow" aria-hidden="true" />
        <div className="preloader-grid" aria-hidden="true" />
        <div className="preloader-inner">
          <div className="preloader-mark">
            <span className="preloader-orbit preloader-orbit-a" aria-hidden="true" />
            <span className="preloader-orbit preloader-orbit-b" aria-hidden="true" />
            <Image src="/brand/plixo-logo.webp" alt="" width={420} height={449} priority sizes="220px" className="preloader-logo" />
          </div>
          <div className="preloader-word" aria-hidden="true">
            {"PLIXO".split("").map((letter, index) => (
              <span key={`${letter}-${index}`} style={{ "--i": index } as React.CSSProperties}>
                {letter}
              </span>
            ))}
          </div>
          <p className="preloader-label">CREATIVE INTELLIGENCE STUDIO</p>
          <div className="preloader-track" aria-hidden="true">
            <i />
          </div>
          <span className="preloader-caption">تجربه‌ای تازه در حال شکل‌گرفتن است</span>
        </div>
        <span className="preloader-corner preloader-corner-a" aria-hidden="true">PLIXO / 2026</span>
        <span className="preloader-corner preloader-corner-b" aria-hidden="true">DESIGN · TECHNOLOGY · AI</span>
      </div>
    </>
  );
}
