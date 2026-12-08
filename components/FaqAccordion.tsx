"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/catalog";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-hairline divide-y divide-hairline">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const number = `0${idx + 1}`;
        return (
          <div
            key={item.question}
            className={`transition-colors duration-500 ${
              isOpen ? "bg-alabaster" : "bg-transparent"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="group flex w-full cursor-pointer items-center justify-between gap-6 px-1 py-6 text-left md:py-7"
            >
              <div className="flex items-start gap-5 md:gap-7">
                <span
                  className={`pt-1 font-display text-[18px] italic transition-colors duration-300 ${
                    isOpen ? "text-brass" : "text-subtle"
                  }`}
                >
                  {number}
                </span>
                <span className="font-display text-[23px] font-normal leading-[1.18] text-ink md:text-[27px]">
                  {item.question}
                </span>
              </div>

              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border text-[18px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? "rotate-45 border-ink bg-ink text-bone"
                    : "border-hairline text-ink group-hover:border-ink"
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>

            <div
              className="grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                <div className="max-w-2xl pb-7 pl-11 pr-4 text-[14px] leading-[1.85] text-muted md:pl-[60px] md:text-[15px]">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}