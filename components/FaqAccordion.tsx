"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/catalog";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="accordion" data-reveal>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`acc-item ${isOpen ? "is-open" : ""}`}
          >
            <button
              type="button"
              className="acc-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              {item.question}
              <span className="acc-icon" aria-hidden="true" />
            </button>
            <div
              className="acc-panel"
              style={{
                maxHeight: isOpen ? "420px" : "0px",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="acc-panel-inner">{item.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
