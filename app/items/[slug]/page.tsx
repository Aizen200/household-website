import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductGallery } from "@/components/ProductGallery";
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
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section
          className="page-head"
          style={{ paddingBottom: "clamp(20px, 2.6vw, 36px)" }}
        >
          <div className="shell-wide">
            <nav aria-label="Breadcrumb" className="breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/items">Products</Link>
              <span>/</span>
              <Link href={`/items#${item.categorySlug}`}>
                {item.categoryLabel}
              </Link>
              <span>/</span>
              <span>{item.name}</span>
            </nav>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="shell-wide">
            <div className="pdp">
              <ProductGallery item={item} />

              <div
                className="pdp__info"
                data-reveal
                style={{ "--rd": "120ms" } as CSSProperties}
              >
                <div className="cluster">
                  <span className="tag">{item.categoryLabel}</span>
                </div>
                <h1 className="display-2">{item.name}</h1>
                <p className="lede" style={{ marginTop: "var(--stack-3)" }}>
                  {item.description}
                </p>

                <dl className="spec-list">
                  <div>
                    <dt>Reference</dt>
                    <dd>{item.sku}</dd>
                  </div>
                  <div>
                    <dt>Material</dt>
                    <dd>{item.material}</dd>
                  </div>
                  <div>
                    <dt>Dimensions</dt>
                    <dd>{item.dimensions}</dd>
                  </div>
                  <div>
                    <dt>Stocked in</dt>
                    <dd>{item.city}</dd>
                  </div>
                  <div>
                    <dt>Care</dt>
                    <dd>{item.careNote}</dd>
                  </div>
                </dl>

                <ItemEnquiryBox item={item} />
              </div>
            </div>
          </div>
        </section>

        <section className="section band band--line">
          <div className="shell-wide">
            <div className="spread section-head">
              <h2 className="display-2">
                <span className="mask-line" data-reveal>
                  <span>Related pieces</span>
                </span>
              </h2>
              <Link className="link-arrow" href="/items">
                All pieces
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
              {related.map((entry) => (
                <ProductCard key={entry.slug} item={entry} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
