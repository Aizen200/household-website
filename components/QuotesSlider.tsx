"use client";

import { useCallback, useEffect, useState } from "react";
import type { Testimonial } from "@/lib/catalog";

interface QuotesSliderProps {
  items: Testimonial[];
}

export function QuotesSlider({ items }: QuotesSliderProps) {
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (next: number) => {
      setIndex(((next % items.length) + items.length) % items.length);
    },
    [items.length]
  );

  useEffect(() => {
    if (items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [items.length, index]);

  return (
    <div className="quotes" data-quotes>
      <div className="quote-track">
        {items.map((item, i) => (
          <blockquote
            key={item.buyer}
            className={`quote ${i === index ? "is-active" : ""}`}
          >
            <p className="quote__text">{item.quote}</p>
            <div className="quote__by">
              <span className="av">{item.buyer.charAt(0)}</span>
              <div>
                <b>
                  {item.buyer} · {item.city}
                </b>
                <span>{item.itemBought}</span>
              </div>
            </div>
          </blockquote>
        ))}
      </div>

      <div className="quote-controls">
        <button
          type="button"
          className="quote-btn"
          onClick={() => go(index - 1)}
          aria-label="Previous quote"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          type="button"
          className="quote-btn"
          onClick={() => go(index + 1)}
          aria-label="Next quote"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
