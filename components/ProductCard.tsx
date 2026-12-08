import Image from "next/image";
import Link from "next/link";
import type { ProductItem } from "@/lib/catalog";

interface ProductCardProps {
  item: ProductItem;
  priority?: boolean;
}

export function ProductCard({ item, priority = false }: ProductCardProps) {
  return (
    <Link href={`/items/${item.slug}`} className="group flex flex-col">
      <div className="image-zoom relative aspect-[4/5] w-full overflow-hidden bg-sand">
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
          className="object-cover object-center opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-hover:opacity-100"
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
          <span className="rounded-full bg-bone/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink shadow-sm backdrop-blur-md">
            {item.availability}
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink/80 text-[14px] text-bone opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
            ↗
          </span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent p-5 pt-14 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-[12px] font-medium tracking-[0.03em] text-bone">
            View piece & enquire
          </p>
        </div>
      </div>

      <div className="flex items-start justify-between gap-4 pt-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-subtle">
            {item.categoryLabel}
          </p>
          <h3 className="mt-2 font-display text-[25px] font-normal leading-[1.08] text-ink transition-colors duration-300 group-hover:text-brass md:text-[27px]">
            {item.name}
          </h3>
          <p className="mt-2 text-[12px] text-subtle">{item.material}</p>
        </div>
        <p className="shrink-0 pt-6 font-display text-[21px] text-ink">
          {item.priceDisplay}
        </p>
      </div>
    </Link>
  );
}