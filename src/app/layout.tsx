import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { site } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const title = "Sushma | Creative Communication & Digital Content Designer";
const description =
  "Creative communication, content and digital design services by Sushma in Pondicherry. Pamphlets, catalogues, social media creatives, banners, content and digital design.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "Sushma",
    "content designer Pondicherry",
    "pamphlet design",
    "social media creatives",
    "Canva designer",
    "catalogue design",
    "content writing",
  ],
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: "Sushma — Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b1f3f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        {/* reducedMotion="user" makes every Framer Motion transform/layout animation
            respect prefers-reduced-motion automatically; opacity fades still run. */}
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
