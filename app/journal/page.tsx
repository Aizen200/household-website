import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JOURNAL_POSTS } from "@/lib/catalog";

export default function JournalPage() {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <Header />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-5 md:px-8 lg:px-10 py-10 md:py-16">
        <div className="max-w-2xl pb-10">
          <h1 className="text-[36px] md:text-[50px] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            Notes on living slowly
          </h1>
          <p className="mt-4 text-[16px] leading-[1.6] text-muted">
            Guides on solid wood joinery, seasoning brass and cast iron, and
            measuring everyday rooms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14">
          {JOURNAL_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full bg-sand overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <p className="mt-4 text-[13px] text-subtle">
                {post.category} · {post.date}
              </p>
              <h2 className="mt-2 text-[22px] font-normal leading-[1.28] text-ink group-hover:opacity-65 transition-opacity">
                {post.title}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
