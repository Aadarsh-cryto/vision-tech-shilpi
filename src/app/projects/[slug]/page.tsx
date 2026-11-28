import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { PageIntro, SiteFrame } from "@/components/SiteFrame";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await db.project.findFirst({ where: { slug, published: true, archived: false } });
  return project ? { title: project.metaTitle || `${project.title} | Vision Tech Shilpi`, description: project.metaDescription || project.summary, openGraph: { images: project.socialImageUrl || project.imageUrl ? [project.socialImageUrl || project.imageUrl!] : [] } } : { title: "Project not found" };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await db.project.findFirst({ where: { slug, published: true, archived: false } });
  if (!project) notFound();
  return <SiteFrame><PageIntro eyebrow="PROJECT" title={project.title}>{project.summary}</PageIntro><section className="section wrap"><div className="project-image" style={{ maxWidth: 820, height: 380, ...(project.imageUrl ? { backgroundImage: `linear-gradient(0deg, #080a1955, transparent), url(${JSON.stringify(project.imageUrl)})` } : {}) }} /><p style={{ maxWidth: 760, marginTop: 32, color: "var(--muted)", lineHeight: 1.9, whiteSpace: "pre-wrap" }}>{project.description}</p></section></SiteFrame>;
}
