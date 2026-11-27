import type { Metadata } from "next";
import { LANG_SCRIPT } from "@/lib/lang-script";
import { FONTS_URL } from "@/lib/fonts";
import "./globals.css";

const SITE_URL = "https://glerie.vercel.app";
const TITLE = "Combine Art & Motion — Galerie";
const DESCRIPTION =
  "A digital art gallery with a cinematic scroll experience, curated artworks, painter profiles and an English and Persian interface.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Combine Art & Motion",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/images/favicon.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/images/favicon.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Combine Art & Motion",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["fa_IR"],
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={FONTS_URL} rel="stylesheet" />
      </head>
      <body className="locked" suppressHydrationWarning>{children}</body>
    </html>
  );
}
