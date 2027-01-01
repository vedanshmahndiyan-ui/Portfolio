import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllProjects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, priority: 1.0 },
    { url: `${baseUrl}/projects`, lastModified: now, priority: 0.9 },
    { url: `${baseUrl}/interests`, lastModified: now, priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, priority: 0.8 },
    { url: `${baseUrl}/summary`, lastModified: now, priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getAllProjects().map(
    ({ meta }) => ({
      url: `${baseUrl}/projects/${meta.slug}`,
      lastModified: new Date(`${meta.date}-01T00:00:00Z`),
      priority: meta.featured ? 0.85 : 0.75,
    }),
  );

  return [...staticRoutes, ...projectRoutes];
}
