import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { CSSProperties } from "react";
import { siteConfig } from "@/config/site.config";
import { themeConfig } from "@/config/theme.config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: siteConfig.seo.title,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.company.name,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    creator: siteConfig.seo.twitterHandle,
    images: [siteConfig.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const themeCssVariables = {
  "--brand-primary": themeConfig.colors.primary,
  "--brand-accent": themeConfig.colors.accent,
  "--brand-accent-hover": themeConfig.colors.accentHover,
  "--brand-accent-soft": themeConfig.colors.accentSoft,
  "--brand-bg": themeConfig.colors.background,
  "--brand-surface": themeConfig.colors.surface,
  "--brand-muted": themeConfig.colors.textMuted,
  "--brand-border-light": themeConfig.colors.borderLight,
  "--brand-border-dark": themeConfig.colors.borderDark,
} as CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      style={themeCssVariables}
    >
      <body className="antialiased selection:bg-[var(--brand-accent)] selection:text-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
