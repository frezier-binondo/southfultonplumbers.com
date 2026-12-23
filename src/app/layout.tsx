import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { SITE } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1F33",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "Plumbing Services in South Fulton, GA",
    template: "%s",
  },
  description:
    "Reliable phone-only plumbing services in South Fulton, GA. Emergency plumbing, drain cleaning, hydro jetting, leak detection, slab leaks, sewer lines, and water heaters. Call Now.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE.brand,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "kF2a1a_03RKyRy8EAxux_7mZxiZpoMsTORVPO5NAGQA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: SITE.brand,
    url: SITE.domain,
    hasMap: SITE.mapShortUrl,
    areaServed: [
      "South Fulton, GA",
      "Fairburn, GA",
      "Union City, GA",
      "College Park, GA",
      "East Point, GA",
      "Palmetto, GA",
    ],
    openingHours: "Mo-Su 00:00-23:59",
  };

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F7F9FB] text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
