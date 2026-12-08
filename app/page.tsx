"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ProductCard } from "@/components/ProductCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQS, ITEMS, TESTIMONIALS } from "@/lib/catalog";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export default function HomePage() {
  const [visibleIds, setVisibleIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setVisibleIds((prev) => new Set([...prev, entry.target.id]));
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const isVisible = (id: string) => visibleIds.has(id);
  const featuredItems = ITEMS.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-warm text-ink">
      <Header />
      <FloatingWhatsApp />

      <main className="flex-1">
        {/* Hero — warm, craft-focused */}
        <section
          id="hero"
          className="relative h-[85svh] min-h-[720px] w-full bg-ink overflow-hidden"
        >
          <Image
            src="/images/side-table.jpg"
            alt="Sunlit wooden dining room with neutral textiles and stoneware"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center hero-drift"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(26,22,18,0.4) 0%, rgba(26,22,18,0.85) 100%)",
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 section-shell flex h-full flex-col justify-end pb-16 pt-[120px] md:pb-24 lg:pb-32">
            <div className="hero-content max-w-[720px]">
              <h1 className="font-display text-[40px] font-light leading-[1.05] tracking-[-0.02em] text-white sm:text-[56px] lg:text-[64px] mb-6">
                Made for daily rooms.<br />
                Reserved over a conversation.
              </h1>
              <p className="text-[16px] leading-[1.8] text-white/90 max-w-xl mb-10">
                Solid-wood chairs and tables, hammered brass kadais, and
                hand-glazed stoneware. Photographed in daylight, no cart, no
                rushed checkout — just a real person on WhatsApp.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/items" className="btn btn-light btn-lift">
                  See the collection
                </Link>
                <a
                  href={buildGeneralEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-brass btn-lift"
                >
                  Message us on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Why — warm clay background */}
        <section className="bg-clay border-y border-hairline">
          <div className="section-shell section-pad grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <div className={`lg:col-span-5 relative aspect-[4/5] w-full bg-card overflow-hidden ${isVisible("why-image") ? "visible" : ""}`} id="why-image">
              <Image
                src="/images/kitchen-shelf.jpg"
                alt="Solid wood kitchen counter and dining table"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div className="lg:col-span-7 lg:pl-4">
              <div className={`reveal ${isVisible("why-text") ? "visible" : ""}`} id="why-text" style={{ transitionDelay: "100ms" }}>
                <h2 className="font-display text-[36px] font-light leading-[1.05] tracking-[-0.02em] text-ink sm:text-[44px] lg:text-[52px] mb-6">
                  Furniture for everyday rooms
                </h2>
              </div>
              <p className={`text-[16px] leading-[1.8] text-muted max-w-xl md:text-[17px] mb-6 ${isVisible("why-desc1") ? "visible" : ""}`} id="why-desc1">
                We bring together small-batch timber furniture and traditional
                Indian kitchen utensils — oak dining chairs, sheesham benches,
                kalai-lined brass cookware, and stoneware sets.
              </p>
              <p className={`text-[16px] leading-[1.8] text-muted max-w-xl md:text-[17px] ${isVisible("why-desc2") ? "visible" : ""}`} id="why-desc2">
                Ask for grain close-ups, brass weight, or a joinery video
                before you decide. A real person replies on WhatsApp in
                minutes.
              </p>
              <div className={`mt-10 flex gap-4 ${isVisible("why-cta") ? "visible" : ""}`} id="why-cta" style={{ transitionDelay: "200ms" }}>
                <Link href="/about" className="btn btn-dark">
                  Our story
                </Link>
                <Link href="/contact" className="text-link">
                  Send room list
                  <span className="text-link-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured pieces */}
        <section className="section-shell section-pad">
          <div className={`mb-16 flex flex-col justify-between gap-8 sm:flex-row sm:items-end ${isVisible("featured-header") ? "visible" : ""}`} id="featured-header">
            <div className="max-w-2xl">
              <h2 className="font-display text-[40px] font-light leading-[1] tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[60px] mb-4">
                Pieces for daily use
              </h2>
              <div className="h-px w-24 bg-brass/40" />
            </div>
            <Link href="/items" className="text-link shrink-0">
              View all {ITEMS.length} pieces
              <span className="text-link-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {featuredItems.map((item) => (
              <ProductCard
                key={item.slug}
                item={item}
                className={`reveal ${isVisible(`product-${item.slug}`) ? "visible" : ""}`}
                id={`product-${item.slug}`}
              />
            ))}
          </div>
        </section>

        {/* How it works — warm, editorial */}
        <section className="bg-clay border-y border-hairline">
          <div className="section-shell section-pad">
            <div className={`mb-20 ${isVisible("how-header") ? "visible" : ""}`} id="how-header">
              <h2 className="font-display text-[40px] font-light leading-[1] tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[60px] mb-6">
                Order in three steps
              </h2>
              <div className="h-px w-24 bg-brass/40" />
            </div>
            <div className="grid grid-cols-1 gap-20 md:grid-cols-1 lg:grid-cols-1 lg:flex lg:flex-col lg:gap-24">
              {[
                {
                  number: "01",
                  title: "Find your piece",
                  detail:
                    "Browse by room. Every piece lists its material, dimensions, and showroom city, with honest daylight photography.",
                  image: "/images/chair-nordic.jpg",
                  imageAlt: "Solid timber dining chair against plaster wall",
                },
                {
                  number: "02",
                  title: "See it up close",
                  detail:
                    "Ask for extra photos, a video of the joinery, or a size comparison. We reply in minutes, not days.",
                  image: "/images/kitchen-shelf.jpg",
                  imageAlt: "Solid wood kitchen counter and dining table",
                },
                {
                  number: "03",
                  title: "Make it yours",
                  detail:
                    "Choose delivery or showroom pickup. Inspect the finish in person, then pay by UPI, bank transfer, or cash on handover.",
                  image: "/images/bench-wood.jpg",
                  imageAlt: "Slatted sheesham entryway bench",
                },
              ].map((step, idx) => (
                <article
                  key={step.number}
                  id={`step-${step.number}`}
                  className={`relative flex flex-col lg:flex-row gap-10 lg:items-center reveal ${isVisible(`step-${step.number}`) ? "visible" : ""} ${idx % 2 === 1 ? "lg:flex-row lg:items-center" : "lg:flex-row lg:flex-row-reverse lg:items-center"}`}
                  style={{ transitionDelay: `${idx * 120}ms` }}
                >
                  <div className="relative w-full lg:w-[42%] shrink-0 h-[520px] overflow-hidden rounded-[2px] border border-hairline bg-card">
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.025]"
                    />
                    <div className="absolute inset-0" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center min-h-[520px] max-w-[560px]">
                    <div className="mb-4 font-display text-[20px] text-brass font-light tracking-[0.1em] uppercase">
                      {step.number}
                    </div>
                    <h3 className="font-display text-[28px] font-normal leading-[1.08] text-ink mb-5 group-hover:text-terracotta transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-[16px] leading-[1.8] text-muted max-w-[520px]">
                      {step.detail}
                    </p>
                    {idx < 2 && (
                      <div className="mt-10 h-px w-full bg-hairline" />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials — warm quote cards */}
        <section className="bg-warm border-y border-hairline">
          <div className="section-shell section-pad">
            <div className={`mb-16 flex flex-col justify-between gap-8 sm:flex-row sm:items-end ${isVisible("testimonials-header") ? "visible" : ""}`} id="testimonials-header">
              <div className="max-w-2xl">
                <h2 className="font-display text-[40px] font-light leading-[1] tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[60px] mb-4">
                  Notes from real homes
                </h2>
                <div className="h-px w-24 bg-brass/40" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.buyer}
                  id={`testimonial-${item.buyer.replace(/\s+/g, "-")}`}
                  className={`flex flex-col gap-5 border-l-2 border-brass/30 pl-8 py-8 ${isVisible(`testimonial-${item.buyer.replace(/\s+/g, "-")}`) ? "visible" : ""}`}
                >
                  <p className="font-display text-[22px] font-light leading-[1.45] tracking-[-0.01em] text-ink italic">
                    “{item.quote}”
                  </p>
                  <p className="text-[14px] font-medium leading-[1.6] text-ink/80">
                    {item.buyer}
                    <span className="text-muted"> · {item.city}</span>
                  </p>
                  <p className="text-[12px] uppercase tracking-[0.16em] text-subtle">
                    {item.itemBought}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-shell section-pad">
          <div className={`mb-16 flex flex-col justify-between gap-8 sm:flex-row sm:items-end ${isVisible("faq-header") ? "visible" : ""}`} id="faq-header">
            <div className="max-w-2xl">
              <h2 className="font-display text-[40px] font-light leading-[1] tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[60px] mb-4">
                Questions we hear often
              </h2>
              <div className="h-px w-24 bg-brass/40" />
            </div>
          </div>
          <FaqAccordion items={FAQS} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
