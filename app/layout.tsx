// app/layout.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Montserrat } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/layout/CookieBanner";
import FloatingStockistBanner from "@/components/stockist/FloatingStockistBanner";
import { getStockistSettings } from "@/lib/stockists";
import { getHeader } from "@/lib/queries/header";
import { getFooter } from "@/lib/queries/footer";
import { getCookieData } from "@/lib/queries/cookie";
import { getBanner } from "@/lib/queries/banner";
import GoogleAnalytics from "@/components/layout/GoogleAnalytics";
import SimpleBanner from "@/components/layout/SimpleBanner";
import "./globals.css";

const bodyFont = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const headingFont = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  // canonical/OG paths from Yoast are relative, so they need a base
  icons: { icon: "/images/cropped-arkfav-1.png" },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Ark Animal Care",
  description: "Practical animal care since 1987. Nutrition, health and farm hygiene products from Ark Animal Care, Ireland.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [stockistSettings, header, footer, cookie, banner] = await Promise.all([getStockistSettings(), getHeader(), getFooter(), getCookieData(), getBanner()]);
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SimpleBanner data={banner} />
        <Header data={header} />
        <main className="flex-1">{children}</main>
        <Footer data={footer} socials={header.socials} />
        <Suspense fallback={null}>
          <FloatingStockistBanner settings={stockistSettings} />
        </Suspense>
        <CookieBanner data={cookie} />
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
      </body>
    </html>
  );
}
