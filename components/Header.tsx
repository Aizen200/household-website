"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BRAND, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

interface HeaderProps {
  isDark?: boolean;
}

const NAV_ITEMS = [
  { label: "Collection", href: "/items", match: "/items" },
  { label: "Our process", href: "/#how-it-works", match: "" },
  { label: "About", href: "/about", match: "/about" },
  { label: "Contact", href: "/contact", match: "/contact" },
];

export function Header({ isDark = false }: HeaderProps) {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => {
      document.body.classList.remove("nav-open");
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`site-header ${isDark ? "is-dark" : ""} ${
          stuck ? "is-stuck" : ""
        }`}
      >
        <div className="site-header__inner">
          <Link
            className="brand"
            href="/"
            aria-label={`${BRAND.name} home`}
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand__mark">{BRAND.shortMark}</span>
            <span className="brand__name">
              <b>{BRAND.name}</b>
              <span>Furniture &amp; everyday utensils</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active =
                item.match &&
                (item.match === "/items"
                  ? pathname.startsWith("/items")
                  : pathname === item.match);
              return (
                <Link
                  key={item.label}
                  className="nav__link"
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <a
              className="btn btn--brass"
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp us
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className="drawer" id="menu">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <a
          href={buildGeneralEnquiryUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          WhatsApp us
        </a>
      </div>
    </>
  );
}
