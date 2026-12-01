import type { Metadata } from "next";
import localFont from "next/font/local";
import { JsonLd } from "@/components/common/JsonLd";
import { MotionProvider } from "@/components/common/MotionProvider";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { site, structuredData } from "@/config/site.config";
import "../globals.css";

const headingFont = localFont({
  src: "../../../public/fonts/plus-jakarta-sans.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-heading",
});

const bodyFont = localFont({
  src: "../../../public/fonts/inter.woff2",
  weight: "400 700",
  display: "swap",
  preload: false,
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: site.url,
  title: `${site.name} | ${site.role}`,
  authors: [{ name: site.name }],
  creator: site.name,
  icons: {
    icon: [{ url: "/lh-mark.svg", type: "image/svg+xml", sizes: "any" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <head>
        <JsonLd data={structuredData} />
      </head>
      <body id="page-top">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <MotionProvider>{children}</MotionProvider>
        <Footer />
      </body>
    </html>
  );
}
