import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { PageIntro, SiteFrame } from "@/components/SiteFrame";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = await db.service.findFirst({ where: { slug, published: true, archived: false } });
  return item ? { title: item.metaTitle || `${item.title} | Vision Tech Shilpi`, description: item.metaDescription || item.summary, openGraph: { images: item.socialImageUrl || item.imageUrl ? [item.socialImageUrl || item.imageUrl!] : [] } } : { title: "Solution not found" };
}

export default async function SolutionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await db.service.findFirst({ where: { slug, published: true, archived: false } });
  if (!item) notFound();
  return <SiteFrame><PageIntro eyebrow="PROPTECH SOLUTION" title={item.title}>{item.summary}</PageIntro><section className="section wrap"><div style={{ maxWidth: 760, color: "var(--muted)", lineHeight: 1.9, whiteSpace: "pre-wrap" }}>{item.description}</div></section></SiteFrame>;
}
