import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { projects } from "@/data/projects";
import { news } from "@/data/news";

const pages = ["/", "/about", "/business", "/projects", "/technology", "/sustainability", "/news", "/recruit", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p), priority: p === "/" ? 1 : 0.8 })),
    ...projects.map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), priority: 0.6 })),
    ...news.map((n) => ({ url: absoluteUrl(`/news/${n.id}`), lastModified: n.date, priority: 0.5 })),
  ];
}
