import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { researchEntries } from "@/data/research";

/** Full static sitemap at /sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.domain}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.domain}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.domain}/research`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.domain}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.domain}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${site.domain}/work/${p.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  const researchRoutes: MetadataRoute.Sitemap = researchEntries.map((r) => ({
    url: `${site.domain}/research/${r.slug}`,
    lastModified: r.date ? new Date(r.date) : now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...researchRoutes];
}
