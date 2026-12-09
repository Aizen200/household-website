"use client";

import Link from "next/link";
import { useRef } from "react";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

const STEPS = [
  {
    number: "01",
    title: "Find your piece",
    detail:
      "Browse by room. Every piece lists its material, dimensions, and showroom city, with honest daylight photography.",
  },
  {
    number: "02",
    title: "See it up close",
    detail:
      "Ask for extra photos, a video of the joinery, or a size comparison. We reply in minutes, not days.",
  },
  {
    number: "03",
    title: "Make it yours",
    detail:
      "Choose delivery or showroom pickup. Inspect the finish in person, then pay by UPI, bank transfer, or cash on handover.",
  },
];

export function ConciergeSection() {
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const glowEl = glowRef.current;
    if (!glowEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    glowEl.style.transform = `translate(${e.clientX - r.left - 310}px, ${
      e.clientY - r.top - 310
    }px)`;
  };

  return (
    <section
      className="section concierge"
      id="how-it-works"
      onMouseMove={handleMouseMove}
    >
      <div className="concierge__glow" ref={glowRef} />
      <div className="shell">
        <div className="concierge__inner">
          <div data-reveal>
            <h2 className="display-2 concierge__title">
              <span className="mask-line">
                <span>Order in</span>
              </span>
              <span className="mask-line" style={{ ["--rd" as string]: "90ms" }}>
                <span>three steps</span>
              </span>
            </h2>
            <p className="lede" style={{ marginTop: "var(--stack-4)" }}>
              Every piece is photographed in daylight and reserved directly on
              WhatsApp. No cart, no account, just a real person who replies in
              minutes.
            </p>
            <div className="cluster" style={{ marginTop: "var(--stack-5)" }}>
              <a
                className="btn btn--brass btn--lg"
                href={buildGeneralEnquiryUrl("a piece")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
              <Link className="btn btn--ghost-light btn--lg" href="/items">
                Explore catalog
              </Link>
            </div>
          </div>

          <ol className="steps" data-reveal>
            {STEPS.map((step) => (
              <li key={step.number}>
                <b>{step.number}</b>
                <span>
                  <span className="t">{step.title}</span>
                  <span className="d">{step.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
