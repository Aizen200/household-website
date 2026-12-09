import Link from "next/link";
import { CATEGORIES } from "@/lib/catalog";
import { BRAND, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell shell-wide">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <span className="brand__mark">{BRAND.shortMark}</span>
              <span className="brand__name">
                <b>{BRAND.name}</b>
                <span>Furniture &amp; everyday utensils</span>
              </span>
            </Link>
            <p>
              Solid timber furniture, hammered brass cookware, and stoneware
              utensils. Photographed honestly in natural light and reserved
              directly over WhatsApp.
            </p>
            <div className="cluster" style={{ marginTop: "var(--stack-3)" }}>
              <span
                className="tag"
                style={{
                  color: "var(--on-dark-muted)",
                  borderColor: "rgba(239,232,220,.24)",
                  background: "transparent",
                }}
              >
                {BRAND.hours}
              </span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Collection</h4>
            <ul>
              <li>
                <Link href="/items">All pieces</Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/items#${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Studio</h4>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">Our Story</Link>
              </li>
              <li>
                <Link href="/#how-it-works">How It Works</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Showroom &amp; Desk</h4>
            <p style={{ color: "var(--on-dark)", fontSize: "0.94rem" }}>
              {BRAND.showroomAddress}
            </p>
            <p
              style={{
                color: "var(--on-dark-muted)",
                fontSize: "0.9rem",
                marginTop: "6px",
              }}
            >
              {BRAND.city}
            </p>
            <ul style={{ marginTop: "var(--stack-3)" }}>
              <li>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {BRAND.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {BRAND.name}, 2026. Crafted for daily living.</span>
          <span>
            <Link href="/about#principles">Our Promise</Link> ·{" "}
            <Link href="/#how-it-works">Delivery &amp; Pickup</Link> ·{" "}
            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
