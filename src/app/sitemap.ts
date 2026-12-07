import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getProjects } from "@/data/projects";

/** Sitemap at /sitemap.xml, including projects currently published in the CMS. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.domain}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.domain}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.domain}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.domain}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${site.domain}/work/${p.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
