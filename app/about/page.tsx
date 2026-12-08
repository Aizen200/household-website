import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BRAND, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

const VALUES = [
  {
    number: "01",
    title: "Built for everyday rooms",
    body: "Every chair, bench, brass kadai, and stoneware bowl in our collection is chosen for daily family use, with sturdy joinery, thick-gauge metal, and honest finishes.",
  },
  {
    number: "02",
    title: "Honest daylight inspection",
    body: "We photograph every piece in natural light and share unedited WhatsApp clips of wood grain, undersides, or cookware weight before you confirm.",
  },
  {
    number: "03",
    title: "Conversations over checkouts",
    body: "Furnishing a dining room or equipping a kitchen works better with a real reply in minutes than an automated cart. One WhatsApp thread covers sizing, availability, and delivery.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <Header />

      <main className="flex-1">
        <section className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-[36px] md:text-[50px] font-light leading-[1.1] tracking-[-0.02em] text-ink">
              Furniture &amp; utensils made to stay in homes, not landfill.
            </h1>
            <p className="text-[16px] leading-[1.7] text-muted max-w-xl">
              {BRAND.name} brings together small-batch timber furniture and
              traditional Indian kitchen utensils, from oak dining chairs and
              sheesham benches to kalai-lined brass cookware and stoneware sets.
            </p>
            <p className="text-[16px] leading-[1.7] text-muted max-w-xl">
              Instead of forcing a rushed online checkout on tactile pieces,
              every enquiry goes straight to our showroom team on WhatsApp.
            </p>
            <div className="pt-4 flex flex-wrap items-center gap-8 text-[15px]">
              <Link
                href="/items"
                className="text-ink underline underline-offset-[7px] decoration-1 hover:opacity-60"
              >
                See the collection
              </Link>
              <a
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline underline-offset-[7px] decoration-1 hover:opacity-60"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] w-full bg-sand overflow-hidden">
            <Image
              src="/images/side-table.jpg"
              alt="Wooden dining interior with neutral textiles and stoneware"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="bg-sand py-14 md:py-20">
          <div className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10">
            <h2 className="text-[28px] md:text-[38px] font-light leading-[1.15] text-ink pb-8 border-b border-hairline">
              Three quiet principles
            </h2>

            <div className="divide-y divide-hairline">
              {VALUES.map((val) => (
                <div
                  key={val.number}
                  className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <span className="md:col-span-2 text-[18px] text-subtle">
                    {val.number}
                  </span>
                  <h3 className="md:col-span-4 text-[22px] md:text-[26px] font-light text-ink">
                    {val.title}
                  </h3>
                  <p className="md:col-span-6 text-[16px] leading-[1.6] text-muted max-w-xl">
                    {val.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
