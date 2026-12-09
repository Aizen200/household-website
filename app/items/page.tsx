import Link from "next/link";
import type { CSSProperties } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CatalogFilterClient } from "@/components/CatalogFilterClient";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export default function ItemsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="page-head">
          <div className="shell">
            <h1
              className="display-1"
              data-mask
              style={{ maxWidth: "16ch" }}
            >
              <span className="mask-line">
                <span>Furniture &amp;</span>
              </span>
              <span
                className="mask-line"
                style={{ "--rd": "90ms" } as CSSProperties}
              >
                <span>everyday utensils</span>
              </span>
            </h1>
            <p
              className="lede"
              style={{ marginTop: "var(--stack-4)", maxWidth: "56ch" }}
            >
              Every piece is photographed in daylight and reserved directly on
              WhatsApp. Open any item for material notes, measurements, and a
              pre-filled enquiry.
            </p>
          </div>
        </section>

        <section
          className="section"
          id="categories"
          style={{ paddingTop: "clamp(28px, 3vw, 44px)" }}
        >
          <div className="shell-wide">
            <CatalogFilterClient />
          </div>
        </section>

        <section className="section band band--line">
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
                <Link
                  className="btn btn--outline btn--lg"
                  href="/#how-it-works"
                >
                  How it works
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
