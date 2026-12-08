import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JOURNAL_POSTS } from "@/lib/catalog";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

interface JournalPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return JOURNAL_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function JournalPostPage({
  params,
}: JournalPostPageProps) {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <Header />

      <main className="flex-1 max-w-[880px] w-full mx-auto px-5 md:px-8 py-10 md:py-16">
        <Link
          href="/journal"
          className="text-[14px] text-subtle hover:text-ink underline underline-offset-[6px] decoration-1"
        >
          Back to journal
        </Link>

        <header className="mt-8 pb-10">
          <p className="text-[13px] text-subtle">
            {post.category} · {post.date} · {post.readTime}
          </p>
          <h1 className="mt-4 text-[34px] md:text-[46px] font-light leading-[1.12] tracking-[-0.02em] text-ink">
            {post.title}
          </h1>
          <p className="mt-4 text-[17px] leading-[1.6] text-muted">
            {post.excerpt}
          </p>
        </header>

        <div className="mb-12 relative aspect-[16/10] bg-sand overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 880px) 100vw, 880px"
            className="object-cover"
          />
        </div>

        <article className="space-y-6 text-[17px] leading-[1.7] text-ink/90">
          {post.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </article>

        <div className="mt-16 pt-10 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[18px] text-ink">
            Questions about dimensions or care?
          </p>
          <a
            href={buildGeneralEnquiryUrl(post.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] text-ink underline underline-offset-[7px] decoration-1 hover:opacity-60"
          >
            Message us on WhatsApp
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
