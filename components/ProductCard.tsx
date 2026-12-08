import Image from "next/image";
import Link from "next/link";
import type { ProductItem } from "@/lib/catalog";
import { ParallaxFrame } from "@/components/Motion";

interface ProductCardProps {
  item: ProductItem;
}

export function ProductCard({ item }: ProductCardProps) {
  return (
    <Link href={`/items/${item.slug}`} className="group flex flex-col gap-4">
      <div className="relative w-full h-[460px] md:h-[420px] xl:h-[540px] bg-sand overflow-hidden">
        <ParallaxFrame
          className="w-full h-full"
          percent={6}
          baseScale={1.09}
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center"
          />
        </ParallaxFrame>

        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{
            transition:
              "opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <Image
            src={item.hoverImage}
            alt={`${item.name} alternate view`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-4 pt-1">
        <div>
          <h3 className="hm-lh text-[19px] font-normal leading-[1.3] text-ink">
            {item.name}
          </h3>
          <p className="mt-1 text-[13px] text-subtle">
            {item.categoryLabel}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 text-[14px] text-ink">
          <span>{item.priceDisplay}</span>
          <span
            className="inline-block opacity-0 -translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0 text-subtle"
            aria-hidden="true"
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
