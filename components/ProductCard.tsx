import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { ProductItem } from "@/lib/catalog";

interface ProductCardProps {
  item: ProductItem;
  priority?: boolean;
  delayMs?: number;
  dataCat?: string;
  reveal?: boolean;
  animationDelayMs?: number;
}

export function ProductCard({
  item,
  priority = false,
  delayMs = 0,
  dataCat,
  reveal = true,
  animationDelayMs,
}: ProductCardProps) {
  const style: CSSProperties = {};
  if (delayMs > 0) {
    (style as Record<string, string>)["--rd"] = `${delayMs}ms`;
  }
  if (typeof animationDelayMs === "number") {
    style.animationDelay = `${animationDelayMs}ms`;
  }

  return (
    <article
      className="product"
      data-reveal={reveal ? "" : undefined}
      data-cat={dataCat}
      style={Object.keys(style).length > 0 ? style : undefined}
    >
      <Link className="product__media" href={`/items/${item.slug}`}>
        <div className="product__badges">
          <span className="tag">{item.categoryLabel}</span>
        </div>
        <Image
          className="is-main"
          src={item.image}
          alt={item.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <Image
          className="is-hover"
          src={item.hoverImage}
          alt=""
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          aria-hidden="true"
        />
        <span className="product__enquire">View piece &amp; enquire</span>
      </Link>
      <div className="product__body">
        <h3 className="product__name">
          <Link href={`/items/${item.slug}`}>{item.name}</Link>
        </h3>
        <p className="product__meta">{item.material}</p>
      </div>
    </article>
  );
}
