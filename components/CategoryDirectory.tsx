"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CATEGORIES } from "@/lib/catalog";
import { LineReveal, Reveal } from "@/components/Motion";

export function CategoryDirectory() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end md:mb-16">
        <div>
          <Reveal yOffset={18} durationMs={800}>
            <p className="eyebrow text-brass">Browse by room</p>
          </Reveal>
          <LineReveal className="mt-5">
            <h2 className="max-w-2xl font-display text-[40px] font-light leading-[1] tracking-[-0.025em] text-ink md:text-[56px]">
              A place for every ritual
            </h2>
          </LineReveal>
        </div>
        <Link href="/items" className="text-link shrink-0">
          View the full collection
          <span className="text-link-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-clay/40 shadow-[0_24px_70px_rgba(50,42,31,0.1)]">
            {CATEGORIES.map((category, idx) => (
              <div
                key={category.slug}
                className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  opacity: activeIndex === idx ? 1 : 0,
                  transform: activeIndex === idx ? "scale(1)" : "scale(1.045)",
                }}
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                  priority={idx === 0}
                />
              </div>
            ))}
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-bone">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bone/65">
                  Now exploring
                </p>
                <p className="mt-1.5 font-display text-[26px] font-light">
                  {CATEGORIES[activeIndex].name}
                </p>
              </div>
              <span className="text-[12px] text-bone/75">
                {CATEGORIES[activeIndex].countLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border-t border-hairline divide-y divide-hairline">
            {CATEGORIES.map((category, idx) => {
              const active = activeIndex === idx;
              return (
                <Link
                  key={category.slug}
                  href={`/items?category=${category.slug}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="group flex items-center justify-between gap-5 py-5 md:py-6"
                >
                  <div className="flex items-center gap-5 md:gap-8">
                    <span
                      className={`text-[10px] font-semibold tracking-[0.14em] transition-colors ${
                        active ? "text-brass" : "text-subtle"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div
                      className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        active ? "translate-x-2" : ""
                      }`}
                    >
                      <h3 className="font-display text-[27px] font-normal leading-[1.05] text-ink md:text-[34px]">
                        {category.name}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-subtle md:text-[13px]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-5">
                    <span className="hidden text-[11px] text-subtle sm:block">
                      {category.countLabel}
                    </span>
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-full border text-[15px] transition-all duration-300 ${
                        active
                          ? "border-ink bg-ink text-bone"
                          : "border-hairline text-subtle group-hover:border-ink group-hover:text-ink"
                      }`}
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}