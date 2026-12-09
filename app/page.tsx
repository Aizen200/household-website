import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ConciergeSection } from "@/components/ConciergeSection";
import { QuotesSlider } from "@/components/QuotesSlider";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQS, ITEMS, TESTIMONIALS } from "@/lib/catalog";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export default function HomePage() {
  const featuredItems = ITEMS.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Header isDark />

      <main className="flex-1">
        {/* Hero */}
        <section className="hero">
          <div className="hero__media">
            <Image
              src="/images/side-table.jpg"
              alt="Sunlit wooden dining room with neutral textiles and stoneware"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center 40%" }}
            />
          </div>
          <div className="hero__scrim" />
          <div className="hero__inner">
            <h1 className="display-1 hero__title">
              <span className="line">
                <span>Made for daily rooms.</span>
              </span>
              <span className="line">
                <span>Reserved over a conversation.</span>
              </span>
            </h1>
            <p
              className="lede hero__lede hero__reveal"
              style={{ "--d": "0.7s" } as CSSProperties}
            >
              Solid-wood chairs and tables, hammered brass kadais, and
              hand-glazed stoneware. Photographed in daylight, no cart, no rushed
              checkout, just a real person on WhatsApp.
            </p>
            <div
              className="hero__actions hero__reveal"
              style={{ "--d": "0.9s" } as CSSProperties}
            >
              <Link className="btn btn--lg" href="/items">
                See the collection
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <a
                className="btn btn--lg btn--ghost-light"
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Furniture for everyday rooms */}
        <section className="section">
          <div className="shell">
            <div className="split">
              <div className="split__content" data-reveal>
                <h2 className="display-2">
                  <span className="mask-line">
                    <span>Furniture for</span>
                  </span>
                  <span
                    className="mask-line"
                    style={{ "--rd": "90ms" } as CSSProperties}
                  >
                    <span>everyday rooms</span>
                  </span>
                </h2>
                <p className="lede">
                  We bring together small-batch timber furniture and traditional
                  Indian kitchen utensils, oak dining chairs, sheesham benches,
                  kalai-lined brass cookware, and stoneware sets.
                </p>
                <p className="lede">
                  Ask for grain close-ups, brass weight, or a joinery video
                  before you decide. A real person replies on WhatsApp in
                  minutes.
                </p>
                <div className="cluster">
                  <Link className="btn btn--outline" href="/about">
                    Our story
                  </Link>
                  <Link className="link-arrow" href="/contact">
                    Send room list
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      width="16"
                      height="16"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </div>
              <div
                className="split__media split__media--tall"
                data-reveal
                data-parallax="0.05"
              >
                <Image
                  src="/images/kitchen-shelf.jpg"
                  alt="Solid wood kitchen counter and dining table"
                  width={900}
                  height={1200}
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Pieces for daily use */}
        <section className="section band band--line">
          <div className="shell">
            <div className="spread section-head">
              <h2 className="display-2" data-reveal>
                <span className="mask-line">
                  <span>Pieces for daily use</span>
                </span>
              </h2>
              <Link className="link-arrow" href="/items">
                View all {ITEMS.length} pieces
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  width="16"
                  height="16"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
            <div className="card-grid">
              {featuredItems.map((item, idx) => (
                <ProductCard
                  key={item.slug}
                  item={item}
                  delayMs={idx * 80}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Order in three steps */}
        <ConciergeSection />

        {/* Notes from real homes */}
        <section className="section" id="reviews">
          <div className="shell">
            <div className="split">
              <div data-reveal>
                <h2
                  className="display-2"
                  style={{ marginBottom: "var(--stack-4)" }}
                >
                  <span className="mask-line">
                    <span>Notes from real homes</span>
                  </span>
                </h2>
                <QuotesSlider items={TESTIMONIALS} />
              </div>
              <div
                className="split__media"
                data-reveal
                data-parallax="0.06"
              >
                <Image
                  src="/images/bench-wood.jpg"
                  alt="Slatted sheesham entryway bench"
                  width={900}
                  height={1125}
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Questions we hear often */}
        <section className="section band band--line">
          <div className="shell">
            <div className="split">
              <div data-reveal>
                <h2 className="display-2">
                  <span className="mask-line">
                    <span>Questions we hear</span>
                  </span>
                  <span
                    className="mask-line"
                    style={{ "--rd": "90ms" } as CSSProperties}
                  >
                    <span>often</span>
                  </span>
                </h2>
                <p className="lede" style={{ marginTop: "var(--stack-4)" }}>
                  Still unsure about a size or finish? A curator is on WhatsApp
                  during showroom hours.
                </p>
              </div>
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="section">
          <div className="shell">
            <div
              className="center flow-lg"
              style={{ maxWidth: "660px", marginInline: "auto" }}
              data-reveal
            >
              <h2 className="display-2">
                <span className="mask-line is-in">
                  <span>Quiet objects for everyday living.</span>
                </span>
              </h2>
              <div className="cluster" style={{ justifyContent: "center" }}>
                <a
                  className="btn btn--brass btn--lg"
                  href={buildGeneralEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
                <Link className="btn btn--outline btn--lg" href="/items">
                  Explore catalog
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
