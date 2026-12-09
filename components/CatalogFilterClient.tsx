"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, ITEMS, type CategorySlug } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export function CatalogFilterClient() {
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(
    "all"
  );
  const [filtering, setFiltering] = useState(false);
  const timerRef = useRef<number | null>(null);

  const triggerFilterAnim = useCallback(() => {
    setFiltering(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setFiltering(false), 600);
  }, []);

  useEffect(() => {
    const syncFromUrl = () => {
      const hashTarget = window.location.hash.replace("#", "");
      if (CATEGORIES.some((c) => c.slug === hashTarget)) {
        setSelectedCategory(hashTarget as CategorySlug);
        document
          .getElementById("categories")
          ?.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const paramTarget = params.get("category") || "";
      if (CATEGORIES.some((c) => c.slug === paramTarget)) {
        setSelectedCategory(paramTarget as CategorySlug);
      }
    };

    const onDocumentClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("/items#")) {
        const slug = href.split("#")[1] || "";
        if (CATEGORIES.some((c) => c.slug === slug)) {
          setSelectedCategory(slug as CategorySlug);
          triggerFilterAnim();
        } else if (slug === "categories") {
          setSelectedCategory("all");
          triggerFilterAnim();
        }
      }
    };

    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);
    document.addEventListener("click", onDocumentClick);

    return () => {
      window.removeEventListener("hashchange", syncFromUrl);
      window.removeEventListener("popstate", syncFromUrl);
      document.removeEventListener("click", onDocumentClick);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [triggerFilterAnim]);

  const selectCategory = (cat: CategorySlug | "all") => {
    setSelectedCategory(cat);
    triggerFilterAnim();
  };

  const filtered = useMemo(() => {
    if (selectedCategory === "all") return ITEMS;
    return ITEMS.filter((item) => item.categorySlug === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <div className="catalog-bar" data-filter-bar>
        <div className="catalog-tabs" role="tablist" aria-label="Filter by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            className={`catalog-tab ${selectedCategory === "all" ? "is-active" : ""}`}
            onClick={() => selectCategory("all")}
          >
            All pieces
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                className={`catalog-tab ${active ? "is-active" : ""}`}
                onClick={() => selectCategory(cat.slug)}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div
          className="card-grid"
          data-filtering={filtering ? "" : undefined}
        >
          {filtered.map((item, idx) => (
            <ProductCard
              key={item.slug}
              item={item}
              reveal={false}
              animationDelayMs={filtering ? idx * 40 : undefined}
              dataCat={item.categorySlug}
            />
          ))}
        </div>
      ) : (
        <p className="empty-note">No pieces match that selection.</p>
      )}
    </>
  );
}
