"use client";

import Image from "next/image";
import { useState } from "react";
import { LineReveal, Reveal } from "@/components/Motion";
import { buildBroadcastListUrl, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

const STEPS = [
  {
    number: "01",
    title: "Browse by room or utensil",
    detail:
      "Every piece lists its solid wood or metal material, dimensions, and showroom city. Photographed honestly in natural daylight.",
    image: "/images/chair-nordic.jpg",
    imageAlt: "Handcrafted solid timber dining chair against plaster wall",
  },
  {
    number: "02",
    title: "Message us on WhatsApp",
    detail:
      "Tap Enquire on any chair, bench, brass pot, or stoneware set. A pre-filled message opens so you can ask for extra daylight photos, videos, or set pricing.",
    image: "/images/stoneware-table.jpg",
    imageAlt: "Ceramic tableware pouring on warm wooden table",
  },
  {
    number: "03",
    title: "Inspect and pay on handover",
    detail:
      "Confirm local delivery or showroom pickup. Check the finish and joinery in person, then pay via UPI, bank transfer, or cash.",
    image: "/images/bench-wood.jpg",
    imageAlt: "Wooden dining setting with slatted timber backdrop",
  },
];

export function HowItWorksSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="how-it-works"
      className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10 py-16 md:py-24"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <LineReveal>
            <h2 className="text-[28px] md:text-[42px] font-light leading-[1.14] tracking-[-0.02em] text-ink">
              Enquiring takes three short steps, made for real homes and not
              rushed checkouts.
            </h2>
          </LineReveal>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[14px] shrink-0">
          <a
            href={buildGeneralEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hm-lr text-ink"
          >
            Start a WhatsApp enquiry
          </a>
          <a
            href={buildBroadcastListUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hm-lr text-ink/75"
          >
            Join new-arrivals broadcast
          </a>
        </div>
      </div>

      {/* 3-Column Interactive Focus-Spotlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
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
              <div
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative bg-bone border border-hairline flex flex-col h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isHovered
                    ? "-translate-y-2 border-ink/40"
                    : isDimmed
                      ? "opacity-65"
                      : "opacity-100"
                }`}
              >
                <div className="relative w-full h-[260px] lg:h-[300px] bg-sand overflow-hidden">
                  <Image
                    src={step.image}
                    alt={step.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered ? "scale-[1.06]" : "scale-100"
                    }`}
                  />
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <span
                      className={`block text-[32px] font-light leading-none tracking-[-0.02em] transition-colors duration-300 ${
                        isHovered ? "text-moss" : "text-subtle/60"
                      }`}
                    >
                      {step.number}
                    </span>
                    <h3 className="mt-4 text-[21px] font-normal leading-[1.28] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] md:text-[15px] leading-[1.6] text-muted">
                      {step.detail}
                    </p>
                  </div>

                  {/* Bottom sweeping hairline */}
                  <div className="relative h-[1px] w-full bg-hairline overflow-hidden">
                    <span
                      className="absolute inset-0 bg-ink origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        transform: isHovered ? "scaleX(1)" : "scaleX(0)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
