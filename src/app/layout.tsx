import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Manrope,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { brandConfig } from "@/config/brand";
import { AppProviders } from "@/components/providers/app-providers";

const geistDisplay = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.siteUrl),
  title: {
    default: `${brandConfig.name} — Legal Complexity Ends Here | Pre-Launch LegalTech`,
    template: `%s | ${brandConfig.name}`,
  },
  description: brandConfig.shortDescription,
  keywords: [...brandConfig.seoKeywords],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: brandConfig.siteUrl,
    siteName: brandConfig.name,
    title: `${brandConfig.name} — ${brandConfig.tagline}`,
    description: brandConfig.shortDescription,
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: `${brandConfig.name} — Pre-Launch LegalTech Concept`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brandConfig.name} — Legal Complexity Ends Here`,
    description: brandConfig.shortDescription,
    images: ["/api/og"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistDisplay.variable} ${geistMono.variable} ${manrope.variable} ${jakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink selection:bg-emerald-500/30 selection:text-[#F0FDF4]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
