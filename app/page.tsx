import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ProductCard } from "@/components/ProductCard";
import { CategoryDirectory } from "@/components/CategoryDirectory";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  HeroAppear,
  LineReveal,
  ParallaxFrame,
  Reveal,
} from "@/components/Motion";
import { FAQS, ITEMS, TESTIMONIALS } from "@/lib/catalog";
import {
  buildGeneralEnquiryUrl,
  buildItemEnquiryUrl,
} from "@/lib/whatsapp";

export default function HomePage() {
  const featuredGridItems = ITEMS.slice(0, 3);
  const spotlightItem = ITEMS[1];
  const leadStory = TESTIMONIALS[0];

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <Header transparentOverHero />
      <FloatingWhatsApp />

      <main className="flex-1">
        {/* 1. FULL-BLEED 100VH HERO */}
        <section
          id="hero"
          className="relative h-screen min-h-[680px] w-full bg-ink overflow-hidden flex flex-col justify-between"
        >
          <ParallaxFrame
            fillParent
            percent={24}
            baseScale={1.14}
            isHero
          >
            <Image
              src="/images/side-table.jpg"
              alt="Sunlit wooden dining room with neutral textiles and stoneware"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </ParallaxFrame>

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,18,15,0.45) 0%, rgba(20,18,15,0.22) 45%, rgba(20,18,15,0.68) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="h-24" aria-hidden="true" />

          {/* Bottom-aligned Editorial Hero Statement + Dual CTAs */}
          <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10 pb-12 md:pb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8 text-bone">
            <div className="max-w-3xl">
              <LineReveal delay={0.15}>
                <h1 className="text-[40px] sm:text-[54px] lg:text-[66px] font-light leading-[1.06] tracking-[-0.02em] text-bone">
                  Crafted for rooms lived in every day.
                </h1>
              </LineReveal>
              <HeroAppear>
                <p className="mt-5 text-[15px] md:text-[17px] leading-[1.6] text-bone/85 max-w-xl">
                  Solid wood furniture, hammered brass cookware, and matte
                  stoneware utensils. Photographed honestly and reserved
                  directly over WhatsApp.
                </p>
              </HeroAppear>
            </div>

            <HeroAppear>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  href="/items"
                  className="bg-bone text-ink px-6 py-3.5 text-[14px] tracking-[0.02em] hover:bg-sand transition-colors duration-200"
                >
                  Explore collection
                </Link>
                <a
                  href={buildGeneralEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-bone/40 text-bone px-6 py-3.5 text-[14px] tracking-[0.02em] hover:border-bone hover:bg-bone/10 transition-colors duration-200"
                >
                  Chat on WhatsApp
                </a>
                <div
                  className="hidden sm:flex items-center gap-3 pl-4 text-[12px] tracking-[0.14em] uppercase text-bone/70"
                  aria-hidden="true"
                >
                  <span className="relative w-px h-7 bg-bone/25 overflow-hidden">
                    <span className="absolute inset-x-0 h-3 bg-bone animate-scroll-line" />
                  </span>
                  <span>Scroll</span>
                </div>
              </div>
            </HeroAppear>
          </div>
        </section>

        {/* 2. ABOUT / STUDIO INTRO SPLIT */}
        <section className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10 py-16 md:py-24 border-b border-hairline">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <LineReveal className="max-w-2xl">
                <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-light leading-[1.16] tracking-[-0.02em] text-ink">
                  Solid wood furniture, hammered brass cookware, and everyday
                  utensils built for rooms that get lived in.
                </h2>
              </LineReveal>

              <Reveal yOffset={24} durationMs={900}>
                <p className="text-[15px] md:text-[16px] leading-[1.7] text-muted max-w-xl">
                  Every chair, table, pot, and stoneware set is photographed in
                  natural daylight at our Jaipur showroom. Instead of automated
                  checkouts, you speak directly with our team on WhatsApp to
                  confirm wood grain, vessel sizing, and delivery.
                </p>

                <div className="pt-6 flex flex-wrap items-center gap-6">
                  <Link
                    href="/about"
                    className="bg-ink text-bone px-6 py-3.5 text-[14px] tracking-[0.02em] hover:bg-moss transition-colors duration-200"
                  >
                    Read our story
                  </Link>
                  <a
                    href={buildGeneralEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hm-lr text-[14px] text-ink"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal yOffset={32} durationMs={1000} className="lg:col-span-5">
              <div className="relative w-full h-[380px] sm:h-[440px] bg-sand overflow-hidden">
                <ParallaxFrame
                  className="w-full h-full"
                  percent={6}
                  baseScale={1.08}
                >
                  <Image
                    src="/images/kitchen-shelf.jpg"
                    alt="Sunlit solid wood kitchen counter and dining table"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </ParallaxFrame>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. COLLECTION 1x3 SHOWCASE */}
        <section
          id="collection"
          className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10 py-16 md:py-24"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <LineReveal>
              <h2 className="text-[26px] md:text-[34px] font-light leading-[1.2] tracking-[-0.015em] text-ink">
                Pieces for daily living
              </h2>
            </LineReveal>
            <Link href="/items" className="hm-lr text-[14px] text-ink">
              See all {ITEMS.length} pieces
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {featuredGridItems.map((item, idx) => (
              <Reveal key={item.slug} yOffset={40} durationMs={1050} delayMs={idx * 90}>
                <ProductCard item={item} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. FULL-BLEED 80VH FEATURE BANNER */}
        <section className="relative h-[70vh] md:h-[78vh] min-h-[520px] w-full bg-ink overflow-hidden flex items-end">
          <ParallaxFrame fillParent percent={12} baseScale={1.26}>
            <Image
              src="/images/cookware-brass.jpg"
              alt="Hand-hammered brass and copper cookware hanging in warm kitchen light"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </ParallaxFrame>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,18,15,0.2) 0%, rgba(20,18,15,0.45) 55%, rgba(20,18,15,0.78) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10 pb-12 md:pb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8 text-bone">
            <div className="max-w-xl">
              <LineReveal>
                <h2 className="text-[28px] md:text-[42px] font-light leading-[1.14] tracking-[-0.015em] text-bone">
                  Hammered brass cookware &amp; solid timber dining pieces.
                </h2>
              </LineReveal>
              <p className="mt-4 text-[15px] leading-[1.6] text-bone/85 max-w-lg">
                {spotlightItem.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-8 text-[14px] shrink-0">
              <Link
                href={`/items/${spotlightItem.slug}`}
                className="hm-lr text-bone"
              >
                Explore this piece
              </Link>
              <a
                href={buildItemEnquiryUrl({
                  name: spotlightItem.name,
                  sku: spotlightItem.sku,
                  priceDisplay: spotlightItem.priceDisplay,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="hm-lr text-bone"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* 5. CATEGORY DIRECTORY */}
        <section id="categories" className="bg-sand py-16 md:py-24">
          <div className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10">
            <CategoryDirectory />
          </div>
        </section>

        {/* 6. HOW WHATSAPP ENQUIRY WORKS */}
        <HowItWorksSection />

        {/* 7. BUYER HOMES & TESTIMONIALS (Cohesive Warm Sand Surface) */}
        <section className="bg-sand py-16 md:py-24 text-ink border-y border-hairline">
          <div className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-5" yOffset={32}>
              <div className="relative w-full h-[420px] md:h-[520px] bg-alabaster overflow-hidden">
                <ParallaxFrame
                  className="w-full h-full"
                  percent={8}
                  baseScale={1.12}
                >
                  <Image
                    src="/images/stoneware-table.jpg"
                    alt="Hand-glazed stoneware ceramic bowls and pitcher"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </ParallaxFrame>
              </div>
            </Reveal>

            <div className="lg:col-span-7 space-y-6">
              <LineReveal>
                <blockquote className="text-[24px] md:text-[32px] font-light leading-[1.26] tracking-[-0.015em] text-ink max-w-2xl">
                  “{leadStory.quote}”
                </blockquote>
              </LineReveal>
              <p className="text-[14px] text-subtle">
                {leadStory.buyer} · {leadStory.itemBought} · {leadStory.city}
              </p>

              <div className="pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-6">
                {TESTIMONIALS.slice(1).map((item) => (
                  <div key={item.buyer}>
                    <p className="text-[14px] leading-[1.6] text-ink/85">
                      “{item.quote}”
                    </p>
                    <p className="mt-2 text-[13px] text-subtle">
                      {item.buyer} · {item.city}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. QUESTIONS, ANSWERED */}
        <section className="py-16 md:py-24">
          <div className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
              <div>
                <LineReveal>
                  <h2 className="text-[30px] md:text-[40px] font-light leading-[1.12] tracking-[-0.02em] text-ink">
                    Questions, answered.
                  </h2>
                </LineReveal>
                <p className="mt-4 text-[15px] leading-[1.65] text-muted max-w-md">
                  Need exact timber dimensions, brass care notes, or combined
                  delivery pricing? Speak directly with our showroom team.
                </p>
              </div>

              <Reveal yOffset={24} durationMs={900}>
                <div className="bg-sand border border-hairline p-6 md:p-7 space-y-5">
                  <div className="space-y-1">
                    <p className="text-[15px] font-medium text-ink">
                      Direct WhatsApp Desk
                    </p>
                    <p className="text-[14px] text-muted">
                      Mon to Sat, 10:00 AM to 8:00 PM · Replies in minutes
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={buildGeneralEnquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-ink text-bone px-5 py-3 text-[14px] tracking-[0.02em] hover:bg-moss transition-colors duration-200"
                    >
                      Ask on WhatsApp
                    </a>
                    <Link href="/contact" className="hm-lr text-[14px] text-ink">
                      Send room list
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
