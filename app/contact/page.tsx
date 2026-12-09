import Link from "next/link";
import type { CSSProperties } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { BRAND, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export default function ContactPage() {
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
                    <span>Say hello</span>
                  </span>
                </h1>
              </div>
              <div
                data-reveal
                style={{ "--rd": "120ms" } as CSSProperties}
              >
                <p className="lede">
                  Whether you want daylight photos of a chair, cookware capacity
                  advice, or showroom timings, message us directly on WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="shell">
            <div className="contact-grid">
              <div data-reveal>
                <dl className="contact-facts">
                  <div>
                    <dt>WhatsApp</dt>
                    <dd>
                      {BRAND.whatsappDisplay}
                      <small>{BRAND.hours}</small>
                    </dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a
                        className="link-underline"
                        href={`mailto:${BRAND.email}`}
                      >
                        {BRAND.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>Showroom</dt>
                    <dd>
                      {BRAND.showroomAddress}
                      <small>{BRAND.city}</small>
                    </dd>
                  </div>
                </dl>
                <div
                  className="cluster"
                  style={{ marginTop: "var(--stack-4)" }}
                >
                  <a
                    className="btn btn--brass"
                    href={buildGeneralEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open WhatsApp directly
                  </a>
                  <Link className="btn btn--outline" href="/items">
                    Browse collection
                  </Link>
                </div>
              </div>

              <div
                className="form-card"
                data-reveal
                style={{ "--rd": "120ms" } as CSSProperties}
              >
                <h2
                  className="display-3"
                  style={{ marginBottom: "var(--stack-4)" }}
                >
                  Write your enquiry
                </h2>
                <ContactEnquiryForm />
              </div>
            </div>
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
