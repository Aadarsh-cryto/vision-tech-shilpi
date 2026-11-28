import type { MetadataRoute } from "next";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL || "http://localhost:3000";
  const paths = ["", "/solutions", "/products", "/projects", "/case-studies", "/about", "/contact", "/privacy-policy", "/terms"];
  const staticEntries = paths.map((path) => ({ url: `${base}${path}`, changeFrequency: "weekly" as const }));
  const [services, projects, studies] = await Promise.all([
    db.service.findMany({ where: { published: true, archived: false }, select: { slug: true, updatedAt: true } }),
    db.project.findMany({ where: { published: true, archived: false }, select: { slug: true, updatedAt: true } }),
    db.caseStudy.findMany({ where: { published: true, archived: false }, select: { slug: true, updatedAt: true } }),
  ]);
  return [
    ...staticEntries,
    ...services.map(({ slug, updatedAt }) => ({ url: `${base}/solutions/${slug}`, lastModified: updatedAt })),
    ...projects.map(({ slug, updatedAt }) => ({ url: `${base}/projects/${slug}`, lastModified: updatedAt })),
    ...studies.map(({ slug, updatedAt }) => ({ url: `${base}/case-studies/${slug}`, lastModified: updatedAt })),
  ];
}
