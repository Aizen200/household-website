"use client";

import { useEffect, useState } from "react";
import { BRAND } from "@/lib/whatsapp";

export function Preloader() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const finish = () => {
      document.body.classList.add("is-ready");
      setDone(true);
      window.setTimeout(() => setHidden(true), 1100);
    };

    if (prefersReduced) {
      finish();
      return;
    }

    const t1 = window.setTimeout(finish, 950);
    const onLoad = () => window.setTimeout(finish, 150);
    window.addEventListener("load", onLoad, { once: true });

    return () => {
      window.clearTimeout(t1);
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
