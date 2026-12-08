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
            className={`transition-colors duration-300 ${
              isOpen ? "bg-bone" : "hover:bg-bone/50"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-6 px-5 md:px-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
            >
              <div className="flex items-baseline gap-5 md:gap-7">
                <span
                  className={`text-[13px] tracking-[0.12em] shrink-0 transition-colors duration-300 ${
                    isOpen ? "text-ink font-medium" : "text-subtle"
                  }`}
                >
                  {number}
                </span>
                <span className="text-[17px] md:text-[19px] font-normal leading-[1.35] text-ink">
                  {item.question}
                </span>
              </div>

              <span
                className={`w-8 h-8 border flex items-center justify-center text-[18px] shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? "bg-ink text-bone border-ink"
                    : "border-hairline text-ink group-hover:border-ink"
                }`}
                aria-hidden="true"
              >
                <span
                  className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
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
                <div className="pb-6 pl-14 md:pl-16 pr-12 text-[15px] leading-[1.68] text-muted max-w-2xl">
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
