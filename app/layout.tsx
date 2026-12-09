import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./theme.css";
import { BRAND } from "@/lib/whatsapp";
import { Preloader } from "@/components/Preloader";
import { SiteEffects } from "@/components/SiteEffects";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${BRAND.name} | Considered Furniture & Everyday Objects`,
  description:
    "Solid wood furniture, hammered brass cookware, stoneware tableware, and quiet household essentials, photographed honestly and enquired directly on WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${dmSans.variable} antialiased`}
    >
      <body>
        <Preloader />
        <SiteEffects />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
