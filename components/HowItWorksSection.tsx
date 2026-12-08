"use client";

import Image from "next/image";
import { useState } from "react";
import { LineReveal, Reveal } from "@/components/Motion";
import { buildBroadcastListUrl, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

const STEPS = [
  {
    number: "01",
    title: "Find your piece",
    detail:
      "Browse by room or ritual. Every piece lists its material, dimensions, and showroom city, with honest daylight photography.",
    image: "/images/chair-nordic.jpg",
    imageAlt: "Handcrafted solid timber dining chair against plaster wall",
  },
  {
    number: "02",
    title: "See it up close",
    detail:
      "Ask for extra photos, a video of the joinery, or a side-by-side size comparison. We reply in minutes, not days.",
    image: "/images/stoneware-table.jpg",
    imageAlt: "Ceramic tableware pouring on warm wooden table",
  },
  {
    number: "03",
    title: "Make it yours",
    detail:
      "Choose delivery or showroom pickup. Inspect the finish in person, then pay by UPI, bank transfer, or cash on handover.",
    image: "/images/bench-wood.jpg",
    imageAlt: "Wooden dining setting with slatted timber backdrop",
  },
];

export function HowItWorksSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="how-it-works" className="section-shell section-pad">
      <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end md:mb-16">
        <div className="max-w-3xl">
          <Reveal yOffset={18} durationMs={800}>
            <p className="eyebrow text-brass">How it works</p>
          </Reveal>
          <LineReveal className="mt-5">
            <h2 className="font-display text-[40px] font-light leading-[1] tracking-[-0.025em] text-ink md:text-[56px]">
              From a saved photo to your home, in three thoughtful steps.
            </h2>
          </LineReveal>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[13px] font-medium">
          <a
            href={buildGeneralEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Start a WhatsApp enquiry
            <span className="text-link-arrow" aria-hidden="true">
              →
            </span>
          </a>
          <a
            href={buildBroadcastListUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hm-lr text-muted"
          >
            Join new-arrivals list
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">
        {STEPS.map((step, idx) => {
          const isHovered = hoveredIndex === idx;
          const isDimmed = hoveredIndex !== null && hoveredIndex !== idx;

          return (
            <Reveal
              key={step.number}
              yOffset={36}
              durationMs={950}
              delayMs={idx * 110}
            >
              <article
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group flex h-full flex-col overflow-hidden rounded-[2px] border border-hairline bg-bone transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isHovered
                    ? "-translate-y-2 border-ink/25 shadow-[0_28px_70px_rgba(50,42,31,0.12)]"
                    : isDimmed
                      ? "opacity-60"
                      : "opacity-100"
                }`}
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-sand">
                  <Image
                    src={step.image}
                    alt={step.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered ? "scale-[1.055]" : "scale-100"
                    }`}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-bone/90 font-display text-[20px] text-ink backdrop-blur-md">
                    {step.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h3 className="font-display text-[29px] font-normal leading-[1.05] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-[14px] leading-[1.8] text-muted md:text-[15px]">
                    {step.detail}
                  </p>
                  <div className="mt-7 flex items-center justify-between border-t border-hairline pt-5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-subtle">
                      Step {step.number}
                    </span>
                    <span
                      className={`h-px bg-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isHovered ? "w-14" : "w-6"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}