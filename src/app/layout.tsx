import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import { MotionConfig } from "framer-motion";
import HashScrollFix from "@/components/HashScrollFix";
import { site } from "@/data/site";
import "./globals.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const title = "Sushma — Creative Communication & Visual Storytelling";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — Sushma" },
  description: site.description,
  keywords: [
    "Sushma",
    "creative portfolio",
    "visual storytelling",
    "content writing",
    "social media design",
    "print design",
    "Pondicherry",
  ],
  openGraph: {
    title,
    description: site.description,
    url: site.url,
    siteName: "Sushma — Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4f0e8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${instrument.variable} ${hanken.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        {/* reducedMotion="user" makes Framer Motion transform animations respect
            prefers-reduced-motion automatically; opacity fades still run. */}
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
        <HashScrollFix />
      </body>
    </html>
  );
}
