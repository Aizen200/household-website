"use client";

import Image from "next/image";
import { LineReveal } from "@/components/Motion";
import { buildBroadcastListUrl, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

const STEPS = [
  {
    number: "01",
    title: "Find your piece",
    detail:
      "Browse by room. Every piece lists its material, dimensions, and showroom city, with honest daylight photography.",
    image: "/images/chair-nordic.jpg",
    imageAlt: "Solid timber dining chair against plaster wall",
  },
  {
    number: "02",
    title: "See it up close",
    detail:
      "Ask for extra photos, a video of the joinery, or a size comparison. We reply in minutes, not days.",
    image: "/images/stoneware-table.jpg",
    imageAlt: "Ceramic tableware on warm wooden table",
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
  return (
    <section id="how-it-works" className="section-shell section-pad">
      <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end md:mb-16">
        <div className="max-w-3xl">
          <LineReveal className="mt-5">
            <h2 className="font-display text-[34px] font-light leading-[1.05] tracking-[-0.02em] text-ink sm:text-[42px] lg:text-[48px]">
              Order in three steps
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
            <span className="text-link-arrow" aria-hidden="true">→</span>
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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
        {STEPS.map((step) => (
          <article
            key={step.number}
            className="flex h-full flex-col overflow-hidden rounded-[2px] border border-hairline bg-bone p-6 md:p-8"
          >
            <div className="relative aspect-[5/4] w-full overflow-hidden bg-sand">
              <Image
                src={step.image}
                alt={step.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center"
              />
              <span className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-bone/90 font-display text-[20px] text-ink backdrop-blur-md">
                {step.number}
              </span>
            </div>

            <div className="flex flex-1 flex-col mt-6">
              <h3 className="font-display text-[26px] font-normal leading-[1.05] text-ink">
                {step.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.8] text-muted">
                {step.detail}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
