import type { Metadata } from "next";
import { skills } from "./skills.config";
import { socials } from "./socialLinks.config";

export const site = {
  url: new URL(process.env.PORTFOLIO_URL ?? "https://linhtetaung.digitclover.com"),
  name: "Lin Htet Aung",
  role: "Full-Stack Software Engineer",
  description: "Lin Htet Aung is a full-stack software engineer based in Chiang Mai, Thailand, with software engineering experience at Ace Data Systems in Myanmar.",
  email: "linnhtet3064@gmail.com",
  image: "/profile-image.png",
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = site.image,
  imageAlt = `Portrait of ${site.name}`,
): Metadata {
  const fullTitle = path === "/" ? `${site.name} | ${title}` : `${title} | ${site.name}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, type: "website", siteName: site.name, images: [{ url: image, alt: imageAlt }], locale: "en_US" },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [{ url: image, alt: imageAlt }] },
  };
}

export const personId = new URL("/#person", site.url).href;

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      jobTitle: site.role,
      description: site.description,
      url: site.url.href,
      image: new URL(site.image, site.url).href,
      sameAs: socials.map(({ url }) => url),
      knowsAbout: skills.map(({ name }) => name),
      affiliation: {
        "@type": "Organization",
        name: "Ace Data Systems",
        address: { "@type": "PostalAddress", addressCountry: "MM" },
      },
    },
    { "@type": "WebSite", "@id": new URL("/#website", site.url).href, name: site.name, url: site.url.href, inLanguage: "en", publisher: { "@id": personId } },
  ],
};
