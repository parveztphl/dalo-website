import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { pagesConfig } from "@/config/pages.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.seo.siteUrl;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/team",
    "/pricing",
    "/testimonials",
    "/gallery",
    "/videos",
    "/faqs",
    "/blogs",
    "/contact",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const dynamicRoutes = [
    ...pagesConfig.services.map((s) => `/services/${s.slug}`),
    ...pagesConfig.projects.map((p) => `/projects/${p.slug}`),
    ...pagesConfig.team.map((t) => `/team/${t.slug}`),
    ...pagesConfig.blogs.map((b) => `/blogs/${b.slug}`),
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
