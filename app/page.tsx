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
import {
  FAQS,
  ITEMS,
  JOURNAL_POSTS,
  TESTIMONIALS,
} from "@/lib/catalog";
import {
  buildGeneralEnquiryUrl,
  buildItemEnquiryUrl,
} from "@/lib/whatsapp";

const PROMISES = [
  "Solid, honest materials",
  "Unedited daylight photos",
  "Direct WhatsApp assistance",
  "Pan-India delivery",
];

export default function HomePage() {
  const featuredGridItems = ITEMS.slice(0, 3);
  const spotlightItem = ITEMS[1];
  const leadStory = TESTIMONIALS[0];
  const journalPosts = JOURNAL_POSTS.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <Header transparentOverHero />
      <FloatingWhatsApp />

      <main className="flex-1">
        <section
          id="hero"
          className="relative h-[100svh] min-h-[700px] w-full bg-ink overflow-hidden"
        >
          <ParallaxFrame fillParent percent={22} baseScale={1.13} isHero>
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
                "linear-gradient(180deg, rgba(20,18,15,0.46) 0%, rgba(20,18,15,0.12) 38%, rgba(20,18,15,0.72) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-ink/35 via-transparent to-ink/10"
            aria-hidden="true"
          />

          <div className="relative z-10 section-shell flex h-full flex-col justify-end pb-10 pt-[112px] md:pb-14 lg:pb-16">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-9">
                <HeroAppear>
                  <p className="eyebrow text-bone/75">
                    Furniture & objects for considered living
                  </p>
                </HeroAppear>
                <LineReveal delay={0.12}>
                  <h1 className="mt-5 max-w-[1000px] font-display text-[48px] font-light leading-[0.94] tracking-[-0.035em] text-bone sm:text-[68px] lg:text-[88px] xl:text-[98px]">
                    A quieter way to furnish your every day.
                  </h1>
                </LineReveal>
              </div>

              <HeroAppear className="lg:col-span-3 lg:pb-2">
                <div className="max-w-sm border-l border-bone/35 pl-5 lg:ml-auto">
                  <p className="text-[14px] leading-[1.75] text-bone/80 md:text-[15px]">
                    Timeless timber, tactile brass, and honest stoneware.
                    Chosen slowly, photographed in daylight, and reserved in a
                    conversation.
                  </p>
                  <p className="mt-4 font-display text-[18px] italic text-bone/85">
                    Jaipur · Mumbai · Bengaluru
                  </p>
                </div>
              </HeroAppear>
            </div>

            <HeroAppear>
              <div className="mt-9 flex flex-col gap-6 border-t border-bone/20 pt-7 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                  <Link href="/items" className="btn btn-light">
                    Explore the collection
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <a
                    href={buildGeneralEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    Talk to our team
                  </a>
                </div>
                <div
                  className="hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-bone/65 sm:flex"
                  aria-hidden="true"
                >
                  <span className="relative h-9 w-px overflow-hidden bg-bone/20">
                    <span className="absolute inset-x-0 h-3 bg-bone animate-scroll-line" />
                  </span>
                  Scroll to discover
                </div>
              </div>
            </HeroAppear>
          </div>
        </section>

        <div className="border-b border-hairline bg-bone">
          <div className="section-shell grid grid-cols-2 divide-x divide-hairline md:grid-cols-4">
            {PROMISES.map((promise, idx) => (
              <div
                key={promise}
                className={`flex min-h-[84px] items-center gap-3 px-3 py-5 md:justify-center md:px-5 ${
                  idx > 1 ? "border-t border-hairline md:border-t-0" : ""
                }`}
              >
                <span className="text-[10px] font-medium tracking-[0.12em] text-brass">
                  0{idx + 1}
                </span>
                <span className="text-[12px] font-medium leading-snug text-ink/80 md:text-[13px]">
                  {promise}
                </span>
              </div>
            ))}
          </div>
        </div>

        <section className="section-shell section-pad">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal yOffset={32} durationMs={1000} className="lg:col-span-6">
              <div className="relative">
                <div className="image-zoom relative aspect-[4/5] w-full overflow-hidden bg-sand sm:aspect-[5/5.8]">
                  <ParallaxFrame
                    className="w-full h-full"
                    percent={6}
                    baseScale={1.1}
                  >
                    <Image
                      src="/images/kitchen-shelf.jpg"
                      alt="Sunlit solid wood kitchen counter and dining table"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </ParallaxFrame>
                </div>
                <div className="soft-card absolute -bottom-6 -right-2 max-w-[250px] p-6 sm:right-6 md:-right-6">
                  <p className="font-display text-[36px] font-light leading-none text-ink">
                    12
                  </p>
                  <p className="mt-2 text-[12px] leading-relaxed text-muted">
                    carefully chosen furniture and kitchen pieces, each
                    inspected in natural light
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-6 lg:pl-4">
              <Reveal yOffset={24} durationMs={900}>
                <p className="eyebrow text-brass">The Aangan approach</p>
              </Reveal>
              <LineReveal className="mt-6 max-w-2xl">
                <h2 className="font-display text-[40px] font-light leading-[1.02] tracking-[-0.025em] text-ink sm:text-[52px] lg:text-[62px]">
                  Beautiful objects should feel better the longer you live with
                  them.
                </h2>
              </LineReveal>

              <Reveal yOffset={24} durationMs={900}>
                <p className="mt-7 max-w-xl text-[15px] leading-[1.85] text-muted md:text-[16px]">
                  We bring together small-batch timber furniture and traditional
                  Indian kitchen utensils. No warehouse anonymity, no rushed
                  checkout—just honest materials, exact measurements, and a
                  real person to help you choose.
                </p>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.85] text-muted md:text-[16px]">
                  Ask for the grain close-up, the weight of the brass, or a
                  video of the joinery. We&apos;ll send it before you decide.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Link href="/about" className="btn btn-dark">
                    Our story
                  </Link>
                  <Link href="/journal" className="text-link">
                    Read our journal
                    <span className="text-link-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-bone">
          <div className="section-shell section-pad">
            <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end md:mb-16">
              <div>
                <Reveal yOffset={18} durationMs={800}>
                  <p className="eyebrow text-brass">The collection</p>
                </Reveal>
                <LineReveal className="mt-5">
                  <h2 className="font-display text-[40px] font-light leading-[1] tracking-[-0.025em] text-ink md:text-[56px]">
                    Pieces for daily rituals
                  </h2>
                </LineReveal>
              </div>
              <Link href="/items" className="text-link shrink-0">
                View all {ITEMS.length} pieces
                <span className="text-link-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-7 gap-y-14 md:grid-cols-3">
              {featuredGridItems.map((item, idx) => (
                <Reveal
                  key={item.slug}
                  yOffset={36}
                  durationMs={1000}
                  delayMs={idx * 90}
                >
                  <ProductCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative flex min-h-[680px] w-full items-end overflow-hidden bg-ink md:min-h-[760px]">
          <ParallaxFrame fillParent percent={11} baseScale={1.24}>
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
                "linear-gradient(180deg, rgba(20,18,15,0.2) 0%, rgba(20,18,15,0.34) 48%, rgba(20,18,15,0.82) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="section-shell relative z-10 grid grid-cols-1 items-end gap-10 py-16 md:py-20 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal yOffset={20} durationMs={850}>
                <p className="eyebrow text-bone/65">Made to be used</p>
              </Reveal>
              <LineReveal className="mt-5 max-w-3xl">
                <h2 className="font-display text-[44px] font-light leading-[0.98] tracking-[-0.03em] text-bone sm:text-[58px] lg:text-[72px]">
                  The kind of cookware that becomes part of the family.
                </h2>
              </LineReveal>
            </div>

            <Reveal
              yOffset={26}
              durationMs={900}
              className="lg:col-span-4 lg:pl-8"
            >
              <div className="border-l border-bone/30 pl-6">
                <p className="text-[14px] leading-[1.8] text-bone/75">
                  {spotlightItem.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/items/${spotlightItem.slug}`}
                    className="text-link text-bone"
                  >
                    Discover this piece
                    <span className="text-link-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                  <a
                    href={buildItemEnquiryUrl({
                      name: spotlightItem.name,
                      sku: spotlightItem.sku,
                      priceDisplay: spotlightItem.priceDisplay,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link text-bone/70"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="categories" className="bg-sand">
          <div className="section-shell section-pad">
            <CategoryDirectory />
          </div>
        </section>

        <HowItWorksSection />

        <section className="bg-clay/45 border-y border-hairline">
          <div className="section-shell section-pad grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5" yOffset={32}>
              <div className="relative">
                <div className="image-zoom relative aspect-[4/5] w-full overflow-hidden bg-sand">
                  <ParallaxFrame
                    className="w-full h-full"
                    percent={7}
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
                <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-subtle">
                  From our buyers&apos; homes · {leadStory.city}
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal yOffset={20} durationMs={850}>
                <p className="eyebrow text-brass">Notes from real homes</p>
              </Reveal>
              <LineReveal className="mt-6">
                <blockquote className="max-w-3xl font-display text-[32px] font-light leading-[1.1] tracking-[-0.02em] text-ink sm:text-[42px] lg:text-[50px]">
                  “{leadStory.quote}”
                </blockquote>
              </LineReveal>
              <p className="mt-6 text-[13px] font-medium text-muted">
                {leadStory.buyer} · {leadStory.itemBought}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-7 border-t border-hairline pt-8 sm:grid-cols-2">
                {TESTIMONIALS.slice(1).map((item) => (
                  <div key={item.buyer}>
                    <p className="text-[14px] leading-[1.75] text-ink/75">
                      “{item.quote}”
                    </p>
                    <p className="mt-3 text-[12px] font-medium text-subtle">
                      {item.buyer} · {item.city}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell section-pad">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end md:mb-16">
            <div>
              <Reveal yOffset={18} durationMs={800}>
                <p className="eyebrow text-brass">The Aangan journal</p>
              </Reveal>
              <LineReveal className="mt-5">
                <h2 className="font-display text-[40px] font-light leading-[1] tracking-[-0.025em] text-ink md:text-[56px]">
                  Notes on living well
                </h2>
              </LineReveal>
            </div>
            <Link href="/journal" className="text-link shrink-0">
              All journal entries
              <span className="text-link-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {journalPosts.map((post, idx) => (
              <Reveal
                key={post.slug}
                yOffset={30}
                durationMs={950}
                delayMs={idx * 90}
              >
                <Link href={`/journal/${post.slug}`} className="group block">
                  <div className="image-zoom relative aspect-[4/3] overflow-hidden bg-sand">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brass">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="mt-3 font-display text-[27px] font-normal leading-[1.12] text-ink transition-opacity group-hover:opacity-65">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.75] text-muted">
                    {post.excerpt}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="bg-bone">
          <div className="section-shell section-pad grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="space-y-8 lg:sticky lg:top-32 lg:col-span-5">
              <div>
                <Reveal yOffset={18} durationMs={800}>
                  <p className="eyebrow text-brass">Good to know</p>
                </Reveal>
                <LineReveal className="mt-5">
                  <h2 className="font-display text-[42px] font-light leading-[1] tracking-[-0.025em] text-ink md:text-[58px]">
                    Questions, answered.
                  </h2>
                </LineReveal>
                <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-muted">
                  Need exact dimensions, brass care notes, or combined delivery
                  pricing? A real member of our team will help.
                </p>
              </div>

              <Reveal yOffset={24} durationMs={900}>
                <div className="soft-card relative overflow-hidden p-7 md:p-8">
                  <div
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brass/10"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-[#63b97b]" />
                      <p className="text-[12px] font-semibold uppercase tracking-[0.13em] text-ink">
                        Direct WhatsApp desk
                      </p>
                    </div>
                    <p className="mt-3 text-[14px] leading-relaxed text-muted">
                      Mon to Sat, 10:00 AM to 8:00 PM · Replies in minutes
                    </p>
                    <p className="mt-6 font-display text-[26px] font-light leading-tight text-ink">
                      Bring us your measurements.
                      <br />
                      <span className="italic text-brass">
                        We&apos;ll find the right fit.
                      </span>
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      <a
                        href={buildGeneralEnquiryUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-dark"
                      >
                        Ask on WhatsApp
                      </a>
                      <Link href="/contact" className="text-link">
                        Send room list
                        <span className="text-link-arrow" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 lg:pt-4">
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}