import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/common/JsonLd";
import { Header } from "@/components/header/Header";
import { site, structuredData } from "@/config/site.config";
import "./globals.css";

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
    <html lang="en">
      <head>
        <JsonLd data={structuredData} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        {children}
        <footer className="site-footer page-shell">
          <Link href="/">{site.name}</Link>
          <span>Chiang Mai, Thailand</span>
          <nav aria-label="Footer">
            <Link href="/libraries">Open-source libraries</Link>
            <Link href="/contact">Get in touch</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}
