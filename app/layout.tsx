import type { Metadata } from "next";
import { LANG_SCRIPT } from "@/lib/lang-script";
import { FONTS_URL } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Combine Art & Motion — Galerie",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={FONTS_URL} rel="stylesheet" />
      </head>
      <body className="locked" suppressHydrationWarning>{children}</body>
    </html>
  );
}
