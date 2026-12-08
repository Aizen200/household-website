"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BRAND, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

interface HeaderProps {
  transparentOverHero?: boolean;
}

const NAV_ITEMS = [
  { label: "Collection", href: "/items", match: "/items" },
  { label: "Categories", href: "/#categories", match: "" },
  { label: "Our process", href: "/#how-it-works", match: "" },
  { label: "Journal", href: "/journal", match: "/journal" },
  { label: "About", href: "/about", match: "/about" },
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

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isOverHero = transparentOverHero && overHero && !mobileOpen;

  return (
    <header
      className={`${
        transparentOverHero ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-40 transition-[background-color,border-color,color] duration-500 ${
        isOverHero
          ? "bg-gradient-to-b from-ink/55 via-ink/18 to-transparent text-bone border-b border-transparent"
          : "bg-alabaster/90 text-ink border-b border-hairline backdrop-blur-xl"
      }`}
    >
      <div className="section-shell h-[76px] lg:h-[84px] flex items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 shrink-0"
          aria-label={`${BRAND.name} home`}
        >
          <span
            className={`grid h-9 w-9 place-items-center rounded-full border text-[11px] font-semibold tracking-[0.12em] transition-colors duration-300 ${
              isOverHero ? "border-bone/45" : "border-ink/25"
            }`}
          >
            {BRAND.shortMark}
          </span>
          <span className="font-display text-[22px] font-medium tracking-[0.01em]">
            {BRAND.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[13px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.match !== "" && pathname.startsWith(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="hm-lh opacity-90 hover:opacity-100"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <Link
            href="/contact"
            className="hm-lh text-[13px] font-medium opacity-85 hover:opacity-100"
          >
            Contact
          </Link>
          <a
            href={buildGeneralEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[12px] font-semibold tracking-[0.04em] transition-all duration-300 ${
              isOverHero
                ? "border-bone/45 bg-bone/10 text-bone backdrop-blur-md hover:bg-bone hover:text-ink"
                : "border-ink bg-ink text-bone hover:bg-moss"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#63b97b]" />
            WhatsApp us
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden relative grid h-10 w-10 place-items-center rounded-full border border-current/20"
        >
          <span className="sr-only">{mobileOpen ? "Close" : "Menu"}</span>
          <span
            className={`absolute h-px w-4 bg-current transition-transform duration-300 ${
              mobileOpen ? "rotate-45" : "-translate-y-[3px]"
            }`}
          />
          <span
            className={`absolute h-px w-4 bg-current transition-transform duration-300 ${
              mobileOpen ? "-rotate-45" : "translate-y-[3px]"
            }`}
          />
        </button>
      </div>

      <div
        className={`h-[1.5px] origin-left transition-opacity duration-300 ${
          isOverHero ? "bg-bone/60" : "bg-brass/70"
        }`}
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[76px] z-30 bg-alabaster text-ink">
          <div className="section-shell flex h-full flex-col pb-10 pt-8">
            <nav className="flex flex-col border-t border-hairline text-[29px] font-light leading-none">
              {[
                ...NAV_ITEMS,
                { label: "Contact", href: "/contact", match: "/contact" },
              ].map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-baseline gap-5 border-b border-hairline py-5"
                >
                  <span className="font-sans text-[11px] font-medium tracking-[0.12em] text-subtle">
                    0{idx + 1}
                  </span>
                  <span className="font-display transition-transform duration-300 group-hover:translate-x-1">
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="mt-auto space-y-5">
              <p className="text-[13px] leading-relaxed text-muted">
                Send us your room dimensions or a photo. We&apos;ll help you
                choose in minutes.
              </p>
              <a
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn btn-dark w-full"
              >
                Enquire on WhatsApp
              </a>
              <p className="text-center text-[12px] text-subtle">
                {BRAND.hours}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}