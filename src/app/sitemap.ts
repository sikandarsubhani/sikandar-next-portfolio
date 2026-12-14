import type { MetadataRoute } from "next";
import { LEGAL_DOCS } from "@/data/legal";
import { PROJECTS } from "@/data/projects";
import { SITE, UPDATED } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, lastModified: UPDATED, changeFrequency: "monthly", priority: 1 },
    ...PROJECTS.map((p) => ({
      url: `${SITE.url}/work/${p.slug}`,
      lastModified: UPDATED,
      changeFrequency: "yearly" as const,
      priority: p.featured ? 0.8 : 0.6,
    })),
    ...LEGAL_DOCS.map((doc) => ({
      url: `${SITE.url}/${doc.slug}`,
      lastModified: doc.updated,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
