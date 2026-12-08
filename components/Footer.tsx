import Link from "next/link";
import { CATEGORIES } from "@/lib/catalog";
import { BRAND, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-ink text-bone border-t border-bone/10">
      <div className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10">
        {/* Top Editorial CTA Row */}
        <div className="py-12 md:py-18 border-b border-bone/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-[46px] font-light leading-[1.1] tracking-[-0.02em] text-bone">
              Quiet objects for everyday living.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-bone text-ink px-6 py-3.5 text-[14px] tracking-[0.04em] hover:bg-sand transition-colors duration-200"
            >
              Chat on WhatsApp
            </a>
            <Link
              href="/items"
              className="border border-bone/30 text-bone px-6 py-3.5 text-[14px] tracking-[0.04em] hover:border-bone transition-colors duration-200"
            >
              Explore catalog
            </Link>
          </div>
        </div>

        {/* 4-Column Architectural Directory */}
        <div className="py-10 md:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-b border-bone/15">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-lg font-medium tracking-[0.02em] text-bone">
              {BRAND.name}
            </p>
            <p className="text-[14px] leading-[1.65] text-bone/70 max-w-sm">
              Solid timber furniture, hammered brass cookware, and stoneware
              utensils. Photographed honestly in natural light and reserved
              directly over WhatsApp.
            </p>
            <p className="text-[13px] text-bone/50">{BRAND.hours}</p>
          </div>

          {/* Collection Links */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[13px] text-bone/50">Collection</p>
            <ul className="space-y-2.5 text-[14px] text-bone/85">
              <li>
                <Link href="/items" className="hm-lh">
                  All pieces
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/items?category=${cat.slug}`}
                    className="hm-lh"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-[13px] text-bone/50">Studio</p>
            <ul className="space-y-2.5 text-[14px] text-bone/85">
              <li>
                <Link href="/" className="hm-lh">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hm-lh">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/#categories" className="hm-lh">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hm-lh">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hm-lh">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Showroom & Direct Desk */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[13px] text-bone/50">Showroom &amp; Desk</p>
            <div className="space-y-1.5 text-[14px] leading-[1.6] text-bone/80">
              <p>{BRAND.showroomAddress}</p>
              <p className="text-bone/55">{BRAND.city}</p>
            </div>
            <div className="pt-2 flex flex-col items-start gap-2 text-[14px]">
              <a
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hm-lr text-bone"
              >
                {BRAND.whatsappDisplay}
              </a>
              <a href={`mailto:${BRAND.email}`} className="hm-lh text-bone/75">
                {BRAND.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-bone/55">
          <p>© {BRAND.name}, 2026. Crafted for daily living.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-bone transition-colors">
              Our Promise
            </Link>
            <Link href="/contact" className="hover:text-bone transition-colors">
              Delivery &amp; Pickup
            </Link>
            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bone transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
