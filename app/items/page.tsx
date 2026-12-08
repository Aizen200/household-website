import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CatalogFilterClient } from "@/components/CatalogFilterClient";

interface ItemsPageProps {
  searchParams: Promise<{ category?: string }>;
}

async function CatalogContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolved = await searchParams;
  return <CatalogFilterClient initialCategory={resolved.category} />;
}

export default function ItemsPage({ searchParams }: ItemsPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <Header />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-5 md:px-8 lg:px-10 py-10 md:py-16">
        <div className="max-w-3xl pb-10">
          <h1 className="text-[36px] md:text-[50px] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            Furniture &amp; everyday utensils
          </h1>
          <p className="mt-4 text-[16px] leading-[1.6] text-muted max-w-xl">
            Every piece is photographed in daylight and reserved directly on
            WhatsApp. Open any item for material notes, measurements, and a
            pre-filled enquiry.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="py-12 border-t border-hairline text-[14px] text-subtle">
              Loading collection...
            </div>
          }
        >
          <CatalogContent searchParams={searchParams} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
