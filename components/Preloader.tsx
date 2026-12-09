"use client";

import { useEffect, useState } from "react";
import { BRAND } from "@/lib/whatsapp";

const MIN_PRELOADER_MS = 1150;
const MAX_PRELOADER_MS = 2200;

export function Preloader() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let finished = false;
    let hideTimer: number | undefined;

    const finish = () => {
      if (finished) return;
      finished = true;
      document.body.classList.add("is-ready");
      setDone(true);
      hideTimer = window.setTimeout(() => setHidden(true), 1050);
    };

    if (prefersReduced) {
      finish();
      return () => {
        if (hideTimer) window.clearTimeout(hideTimer);
      };
    }

    const startTime = performance.now();
    let minElapsed = false;
    let pageLoaded = document.readyState === "complete";

    const tryFinish = () => {
      if (minElapsed && pageLoaded) {
        finish();
      }
    };

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryFinish();
    }, MIN_PRELOADER_MS);

    // Fallback in case load takes unusually long
    const maxTimer = window.setTimeout(
      finish,
      Math.max(MIN_PRELOADER_MS, MAX_PRELOADER_MS - (performance.now() - startTime))
    );

    const onLoad = () => {
      pageLoaded = true;
      tryFinish();
    };

    if (!pageLoaded) {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      if (minTimer) window.clearTimeout(minTimer);
      if (maxTimer) window.clearTimeout(maxTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`preloader ${done ? "is-done" : ""}`}
      aria-hidden="true"
    >
      <div className="preloader__panel" />
      <div className="preloader__panel preloader__panel--b" />
      <div className="preloader__center">
        <div className="preloader__word">
          <span>{BRAND.name.replace(" ", "\u00a0")}</span>
        </div>
        <div className="preloader__bar">
          <i />
        </div>
      </div>
    </div>
  );
}
