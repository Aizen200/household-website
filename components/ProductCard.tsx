import Image from "next/image";
import Link from "next/link";
import { buildItemEnquiryUrl } from "@/lib/whatsapp";
import type { ProductItem } from "@/lib/catalog";

interface ProductCardProps {
  item: ProductItem;
  priority?: boolean;
  className?: string;
  id?: string;
}

export function ProductCard({ item, priority = false, className, id }: ProductCardProps) {
  const enquiryUrl = buildItemEnquiryUrl({
    name: item.name,
    sku: item.sku,
    priceDisplay: item.priceDisplay,
  });

  return (
    <article
      className={`group flex flex-col ${className || ""}`}
      id={id}
    >
      <div className="image-zoom relative aspect-[4/5] w-full overflow-hidden bg-clay">
        <Image
          src={item.image}
          alt={item.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center"
        />
        <Image
          src={item.hoverImage}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] group-hover:opacity-100"
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink/80 text-[14px] text-card opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
            ↗
          </span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-ink/60 via-ink/15 to-transparent p-5 pt-14 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-[12px] font-medium tracking-[0.03em] text-card">
            View piece & enquire
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle">
            {item.categoryLabel}
          </p>
          <h3 className="mt-2 font-display text-[25px] font-normal leading-[1.08] text-ink transition-colors duration-300 group-hover:text-terracotta md:text-[27px]">
            {item.name}
          </h3>
          <p className="mt-2 text-[12px] text-subtle">{item.material}</p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`/items/${item.slug}`}
            className="flex-1 btn btn-light btn-lift text-center py-3"
          >
            View piece
          </Link>
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 btn btn-brass btn-lift text-center py-3"
          >
            Enquire now
          </a>
        </div>
      </div>
    </article>
  );
}
