import type { MetadataRoute } from "next";
import { featuredProjects } from "@/config/projects.config";
import { site } from "@/config/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/projects", "/experience", "/contact", "/libraries", ...featuredProjects.map(({ slug }) => `/projects/${slug}`)]
    .map((path) => ({ url: new URL(path, site.url).href }));
}
