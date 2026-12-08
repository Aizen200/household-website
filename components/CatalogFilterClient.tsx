"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, ITEMS, type CategorySlug } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

interface CatalogFilterClientProps {
  initialCategory?: string;
}

export function CatalogFilterClient({
  initialCategory,
}: CatalogFilterClientProps) {
  const validInitial = CATEGORIES.some((c) => c.slug === initialCategory)
    ? (initialCategory as CategorySlug)
    : "all";

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(
    validInitial
  );
  const [availability, setAvailability] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ITEMS.filter((item) => {
      if (selectedCategory !== "all" && item.categorySlug !== selectedCategory) {
        return false;
      }
      if (availability !== "all" && item.availability !== availability) {
        return false;
      }
      if (q) {
        const hay =
          `${item.name} ${item.material} ${item.categoryLabel} ${item.sku} ${item.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, availability, query]);

  return (
    <div>
      {/* Minimal Hemra-style Category Tabs & Search */}
      <div className="border-y border-hairline py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`cursor-pointer transition-opacity ${
              selectedCategory === "all"
                ? "text-ink underline underline-offset-[7px] decoration-1"
                : "text-subtle hover:text-ink"
            }`}
          >
            All ({ITEMS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`cursor-pointer transition-opacity ${
                selectedCategory === cat.slug
                  ? "text-ink underline underline-offset-[7px] decoration-1"
                  : "text-subtle hover:text-ink"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <input
            type="search"
            aria-label="Search furniture or utensils"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chair, kadai, stoneware..."
            className="bg-transparent border-b border-hairline px-1 py-2 text-[14px] text-ink placeholder:text-subtle focus:outline-none focus:border-ink min-w-[220px]"
          />

          <select
            aria-label="Filter by availability"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="bg-transparent border-b border-hairline px-1 py-2 text-[14px] text-ink focus:outline-none focus:border-ink"
          >
            <option value="all">All availability</option>
            <option value="In Stock">In Stock</option>
            <option value="Ready to Ship">Ready to Ship</option>
            <option value="Made to Order">Made to Order</option>
          </select>
        </div>
      </div>

      <div className="py-6 flex items-center justify-between text-[13px] text-subtle">
        <p>
          {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
        </p>
        {(selectedCategory !== "all" || availability !== "all" || query) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setAvailability("all");
              setQuery("");
            }}
            className="underline underline-offset-4 hover:text-ink cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {filtered.map((item) => (
            <ProductCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <div className="py-16 border-t border-hairline">
          <p className="text-[24px] text-ink">
            No matching pieces found in this selection.
          </p>
          <p className="mt-2 text-[15px] text-muted max-w-md">
            Looking for a specific dining dimension or vessel size? Message us
            directly on WhatsApp.
          </p>
          <a
            href={buildGeneralEnquiryUrl(query || undefined)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-[15px] text-ink underline underline-offset-[7px] decoration-1 hover:opacity-60"
          >
            Ask on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
