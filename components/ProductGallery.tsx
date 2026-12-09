"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { ProductItem } from "@/lib/catalog";

interface ProductGalleryProps {
  item: ProductItem;
}

const STUDIO_EXTRAS = [
  "/images/kitchen-shelf.jpg",
  "/images/serving-tray.jpg",
  "/images/journal-workshop.jpg",
  "/images/stoneware-table.jpg",
];

export function ProductGallery({ item }: ProductGalleryProps) {
  const images = useMemo(() => {
    const base = [item.image, item.hoverImage];
    for (const extra of STUDIO_EXTRAS) {
      if (base.length >= 4) break;
      if (!base.includes(extra)) base.push(extra);
    }
    return base;
  }, [item.image, item.hoverImage]);

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="pdp__gallery" data-reveal>
      <div className="pdp__main relative">
        <Image
          src={images[activeIndex]}
          alt={item.name}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 52vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="pdp__thumbs">
        {images.map((src, idx) => (
          <button
            key={src}
            type="button"
            className={`relative ${idx === activeIndex ? "is-active" : ""}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${idx + 1}`}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="120px"
              style={{ objectFit: "cover" }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
