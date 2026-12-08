import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ItemEnquiryBox } from "@/components/ItemEnquiryBox";
import { ProductCard } from "@/components/ProductCard";
import { ITEMS } from "@/lib/catalog";

interface ItemDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ITEMS.map((item) => ({ slug: item.slug }));
}

export default async function ItemDetailPage({ params }: ItemDetailPageProps) {
  const { slug } = await params;
  const item = ITEMS.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  const related = ITEMS.filter((entry) => entry.slug !== item.slug).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <Header />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-5 md:px-8 lg:px-10 py-10 md:py-16">
        <nav
          aria-label="Breadcrumb"
          className="pb-10 flex items-center gap-2 text-[13px] text-subtle"
        >
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <Link href="/items" className="hover:text-ink">
            Products
          </Link>
          <span>/</span>
          <Link
            href={`/items?category=${item.categorySlug}`}
            className="hover:text-ink"
          >
            {item.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-ink">{item.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Borderless Gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-[4/3] w-full bg-sand overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] w-full bg-sand overflow-hidden">
              <Image
                src={item.hoverImage}
                alt={`${item.name} detail view`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Sticky Details */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            <div className="pb-6 border-b border-hairline">
              <p className="text-[13px] text-subtle mb-3">
                {item.categoryLabel} · {item.availability}
              </p>
              <h1 className="text-[32px] md:text-[42px] font-light leading-[1.12] tracking-[-0.015em] text-ink">
                {item.name}
              </h1>
              <p className="mt-3 text-[22px] text-ink">{item.priceDisplay}</p>
              <p className="mt-5 text-[16px] leading-[1.6] text-muted">
                {item.description}
              </p>
            </div>

            <dl className="divide-y divide-hairline border-b border-hairline text-[14px]">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-subtle">Reference</dt>
                <dd className="text-ink text-right">{item.sku}</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-subtle">Material</dt>
                <dd className="text-ink text-right">{item.material}</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-subtle">Dimensions</dt>
                <dd className="text-ink text-right">{item.dimensions}</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-subtle">Stocked in</dt>
                <dd className="text-ink text-right">{item.city}</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-subtle">Care</dt>
                <dd className="text-ink text-right max-w-xs">{item.careNote}</dd>
              </div>
            </dl>

            <ItemEnquiryBox item={item} />
          </div>
        </div>

        <section className="mt-16 pt-12 border-t border-hairline">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-[28px] font-light text-ink">Related pieces</h2>
            </div>
            <Link
              href="/items"
              className="text-[15px] text-ink underline underline-offset-[7px] decoration-1 hover:opacity-60"
            >
              All pieces
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {related.map((entry) => (
              <ProductCard key={entry.slug} item={entry} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
