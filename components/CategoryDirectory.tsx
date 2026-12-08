"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CATEGORIES } from "@/lib/catalog";
import { LineReveal } from "@/components/Motion";

export function CategoryDirectory() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <div className="lg:col-span-5 space-y-8">
        <div>
          <LineReveal>
            <h2 className="text-[28px] md:text-[36px] font-light leading-[1.18] tracking-[-0.015em] text-ink">
              Pieces for dining rooms, kitchens, and quiet corners.
            </h2>
          </LineReveal>
          <div className="mt-6">
            <Link href="/items" className="hm-lr text-[14px] text-ink">
              All pieces
            </Link>
          </div>
        </div>

        <div className="hidden lg:block relative w-full h-[400px] bg-alabaster overflow-hidden">
          {CATEGORIES.map((category, idx) => (
            <div
              key={category.slug}
              className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                opacity: activeIndex === idx ? 1 : 0,
                transform: activeIndex === idx ? "scale(1)" : "scale(1.04)",
              }}
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="40vw"
                className="object-cover object-center"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7 border-t border-hairline divide-y divide-hairline">
        {CATEGORIES.map((category, idx) => (
          <Link
            key={category.slug}
            href={`/items?category=${category.slug}`}
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            className="group py-6 md:py-7 flex items-center justify-between gap-6 transition-all duration-300"
          >
            <div className="flex items-baseline gap-6 md:gap-10">
              <span className="text-[13px] text-subtle w-6 shrink-0">
                0{idx + 1}
              </span>
              <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
                <h3 className="text-[22px] md:text-[28px] font-light leading-[1.2] text-ink">
                  {category.name}
                </h3>
                <p className="mt-1 text-[14px] text-subtle">
                  {category.subtitle}
                </p>
              </div>
            </div>

            <span
              className="text-[16px] text-subtle opacity-0 -translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-ink"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
