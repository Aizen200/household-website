import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./theme.css";
import { BRAND } from "@/lib/whatsapp";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${BRAND.name} | Household Furniture & Everyday Utensils`,
  description:
    "Solid wood furniture, hammered brass cookware, stoneware tableware, and quiet household essentials, photographed honestly and enquired directly on WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} h-full antialiased`}>
      <body
        className={`${bricolage.className} min-h-full flex flex-col bg-alabaster text-ink`}
      >
        {children}
      </body>
    </html>
  );
}
