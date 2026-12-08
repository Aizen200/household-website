"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BRAND, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

interface HeaderProps {
  transparentOverHero?: boolean;
}

const NAV_ITEMS = [
  { label: "Catalog", href: "/items", match: "/items" },
  { label: "Categories", href: "/#categories", match: "" },
  { label: "How it works", href: "/#how-it-works", match: "" },
  { label: "About", href: "/about", match: "/about" },
  { label: "Contact", href: "/contact", match: "/contact" },
];

export function Header({ transparentOverHero = false }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overHero, setOverHero] = useState(transparentOverHero);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (transparentOverHero) {
        const hero = document.getElementById("hero");
        setOverHero(Boolean(hero && hero.getBoundingClientRect().bottom > 90));
      }
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(pct);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [transparentOverHero]);

  const isOverHero = transparentOverHero && overHero && !mobileOpen;

  return (
    <header
      className={`${
        transparentOverHero ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-40 transition-colors duration-300 backdrop-blur-md ${
        isOverHero
          ? "bg-ink/35 text-bone border-b border-bone/15"
          : "bg-alabaster/95 text-ink border-b border-hairline"
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="text-[18px] font-medium tracking-[-0.01em] hover:opacity-75 transition-opacity shrink-0"
        >
          {BRAND.name}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[14px]"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.match !== "" && pathname.startsWith(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="hm-lh"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="lg:hidden text-[14px] tracking-[0.06em] uppercase"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Scroll-progress indicator */}
      <div
        className={`h-[1.5px] origin-left transition-opacity duration-300 ${
          isOverHero ? "bg-bone/70 opacity-70" : "bg-ink/65 opacity-100"
        }`}
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {mobileOpen && (
        <div className="lg:hidden bg-alabaster text-ink border-t border-hairline px-5 py-8 space-y-6">
          <nav className="flex flex-col items-start gap-4 text-[18px]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href={buildGeneralEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="w-full block text-center bg-ink text-bone py-3.5 px-6 text-[14px]"
          >
            Enquire on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
