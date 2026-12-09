import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FaqAccordion } from "@/components/FaqAccordion";
import type { FaqItem } from "@/lib/catalog";
import { BRAND, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

const PRINCIPLES: FaqItem[] = [
  {
    question: "Built for everyday rooms",
    answer:
      "Every chair, bench, brass kadai, and stoneware bowl in our collection is chosen for daily family use, with sturdy joinery, thick-gauge metal, and honest finishes.",
  },
  {
    question: "Honest daylight inspection",
    answer:
      "We photograph every piece in natural light and share unedited WhatsApp clips of wood grain, undersides, or cookware weight before you confirm.",
  },
  {
    question: "Conversations over checkouts",
    answer:
      "Furnishing a dining room or equipping a kitchen works better with a real reply in minutes than an automated cart. One WhatsApp thread covers sizing, availability, and delivery.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="page-head">
          <div className="shell">
            <div className="split">
              <div data-reveal>
                <h1 className="display-1" data-mask>
                  <span className="mask-line">
                    <span>Furniture &amp; utensils made</span>
                  </span>
                  <span
                    className="mask-line"
                    style={{ "--rd": "90ms" } as CSSProperties}
                  >
                    <span>to stay in homes,</span>
                  </span>
                  <span
                    className="mask-line"
                    style={{ "--rd": "180ms" } as CSSProperties}
                  >
                    <span>not landfill.</span>
                  </span>
                </h1>
              </div>
              <div
                className="flow-lg"
                data-reveal
                style={{ "--rd": "120ms" } as CSSProperties}
              >
                <p className="lede">
                  {BRAND.name} brings together small-batch timber furniture and
                  traditional Indian kitchen utensils, from oak dining chairs
                  and sheesham benches to kalai-lined brass cookware and
                  stoneware sets.
                </p>
                <p className="lede">
                  Instead of forcing a rushed online checkout on tactile pieces,
                  every enquiry goes straight to our showroom team on WhatsApp.
                </p>
                <div className="cluster">
                  <Link className="btn" href="/items">
                    See the collection
                  </Link>
                  <a
                    className="link-arrow"
                    href={buildGeneralEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Enquire on WhatsApp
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
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--flush-top">
          <div className="shell-wide">
            <figure
              style={{
                borderRadius: "var(--r-lg)",
                overflow: "hidden",
                margin: 0,
              }}
              data-reveal
              data-parallax="0.04"
            >
              <div
                className="relative w-full"
                style={{ aspectRatio: "21 / 9" }}
              >
                <Image
                  src="/images/side-table.jpg"
                  alt="Wooden dining interior with neutral textiles and stoneware"
                  fill
                  priority
                  sizes="100vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </figure>
          </div>
        </section>

        <section className="section band band--line" id="principles">
          <div className="shell">
            <div className="section-head">
              <h2
                className="display-2"
                data-reveal
                style={{ maxWidth: "20ch" }}
              >
                <span className="mask-line">
                  <span>Three quiet principles</span>
                </span>
              </h2>
            </div>
            <FaqAccordion items={PRINCIPLES} />
          </div>
        </section>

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
