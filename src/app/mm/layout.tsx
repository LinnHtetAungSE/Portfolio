import type { Metadata } from "next";
import localFont from "next/font/local";
import { JsonLd } from "@/components/common/JsonLd";
import { MotionProvider } from "@/components/common/MotionProvider";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { personId, site } from "@/config/site.config";
import "../globals.css";

const headingFont = localFont({ src: "../../../public/fonts/plus-jakarta-sans.woff2", weight: "400 800", display: "swap", variable: "--font-heading" });
const bodyFont = localFont({ src: "../../../public/fonts/inter.woff2", weight: "400 700", display: "swap", preload: false, variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: site.url,
  title: { default: "လင်းထက်အောင် | မြန်မာနိုင်ငံအတွက် Software Engineer", template: "%s" },
  description: "မြန်မာနိုင်ငံအတွက် ERP နှင့် ဝဘ်ဆော့ဖ်ဝဲ ပရောဂျက်များ တည်ဆောက်ခဲ့သော full-stack software engineer လင်းထက်အောင်၏ portfolio။",
  authors: [{ name: site.name }], creator: site.name,
  icons: { icon: [{ url: "/lh-mark.svg", type: "image/svg+xml", sizes: "any" }], apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }] },
  robots: { index: true, follow: true },
};

const mySchema = {
  "@context": "https://schema.org", "@graph": [
    { "@type": "Person", "@id": personId, name: site.name, alternateName: "လင်းထက်အောင်", jobTitle: site.role, description: "မြန်မာနိုင်ငံရှိ အဖွဲ့များအတွက် ERP၊ ပညာရေးနှင့် ဝဘ်ဆော့ဖ်ဝဲများ တည်ဆောက်ခဲ့သော full-stack software engineer။", url: new URL("/mm", site.url).href, image: new URL(site.image, site.url).href },
    { "@type": "WebSite", "@id": `${new URL("/mm", site.url).href}#website`, name: "လင်းထက်အောင် | Portfolio", url: new URL("/mm", site.url).href, inLanguage: "my", publisher: { "@id": personId } },
  ],
};

export default function BurmeseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="my" className={`${headingFont.variable} ${bodyFont.variable}`}><head><JsonLd data={mySchema} /></head><body id="page-top"><a className="skip-link" href="#main-content">အကြောင်းအရာသို့ ကျော်ရန်</a><Header /><MotionProvider>{children}</MotionProvider><Footer /></body></html>;
}
