import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site.config";

export function burmeseMetadata(path: string, title: string, description: string, image = site.image): Metadata {
  const canonical = `/mm${path === "/" ? "" : path}`;
  const englishPath = path;
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical, languages: { en: englishPath, my: canonical, "x-default": englishPath } },
    openGraph: {
      title: fullTitle, description, url: canonical, type: "website", siteName: site.name,
      locale: "my_MM", images: [{ url: image, alt: `လင်းထက်အောင်၏ ဓာတ်ပုံ` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

export function MyHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return <header className="page-heading" lang="my"><h1>{title}</h1><p>{children}</p></header>;
}

export function MyLink({ href, children, className = "text-link" }: { href: string; children: React.ReactNode; className?: string }) {
  return <Link href={href} className={className}>{children}</Link>;
}
