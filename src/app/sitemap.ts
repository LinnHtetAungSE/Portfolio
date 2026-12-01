import type { MetadataRoute } from "next";
import { featuredProjects } from "@/config/projects.config";
import { site } from "@/config/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/projects", "/experience", "/contact", "/libraries", ...featuredProjects.map(({ slug }) => `/projects/${slug}`)];
  return paths.flatMap((path) => {
    const english = new URL(path, site.url).href;
    const burmesePath = `/mm${path === "/" ? "" : path}`;
    const burmese = new URL(burmesePath, site.url).href;
    const languages = { en: english, my: burmese, "x-default": english };
    return [
      { url: english, alternates: { languages } },
      { url: burmese, alternates: { languages } },
    ];
  });
}
