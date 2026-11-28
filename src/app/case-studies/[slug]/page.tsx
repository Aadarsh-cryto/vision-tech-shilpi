import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageIntro, SiteFrame } from "@/components/SiteFrame";
import { db } from "@/lib/db";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import "../case-studies.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (study) return { title: `${study.title} | Vision Tech Shilpi`, description: study.summary, openGraph: { images: [study.image.src] } };
  const item = await db.caseStudy.findFirst({ where: { slug, published: true, archived: false } }).catch(() => null);
  return item ? { title: item.metaTitle || `${item.title} | Vision Tech Shilpi`, description: item.metaDescription || item.summary, openGraph: { images: item.socialImageUrl ? [item.socialImageUrl] : [] } } : { title: "Case study not found" };
}

export default async function CaseStudyDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    const item = await db.caseStudy.findFirst({ where: { slug, published: true, archived: false } }).catch(() => null);
    if (!item) notFound();
    return <SiteFrame><PageIntro eyebrow="CASE STUDY" title={item.title}>{item.summary}</PageIntro><section className="section wrap"><div className="project-image" style={{ maxWidth: 820, height: 380, ...(item.imageUrl ? { backgroundImage: `linear-gradient(0deg, #080a1955, transparent), url(${JSON.stringify(item.imageUrl)})` } : {}) }} /><article style={{ maxWidth: 760, color: "var(--muted)", lineHeight: 1.9, whiteSpace: "pre-wrap", marginTop: 32 }}>{item.body}</article></section></SiteFrame>;
  }

  const index = caseStudies.findIndex((entry) => entry.slug === study.slug);
  return <SiteFrame><PageIntro eyebrow={`CONCEPTUAL CASE STUDY / ${study.category}`} title={study.title}>{study.summary}</PageIntro><main className="case-study-detail wrap">
    <figure className="case-study-hero-image"><Image src={study.image} alt={study.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 1180px" /><figcaption>VISION TECH SHILPI <span>CASE / 0{index + 1}</span></figcaption></figure>
    <section className="case-study-challenge"><p className="eyebrow">THE CHALLENGE</p><h2>Making the next step easier to see.</h2><p>{study.challenge}</p></section>
    <section className="case-study-comparison" aria-labelledby="case-study-comparison-title"><div className="case-study-section-heading"><p className="eyebrow">A CLEARER PROPERTY JOURNEY</p><h2 id="case-study-comparison-title">Old Way <span>vs</span> New Way</h2></div><div className="case-study-comparison-grid"><article className="case-study-way case-study-old"><span className="case-study-way-icon" aria-hidden="true">−</span><p className="case-study-category">THE OLD WAY</p><h3>More friction, less visibility</h3><ul>{study.oldWay.map((point) => <li key={point}>{point}</li>)}</ul></article><article className="case-study-way case-study-new"><span className="case-study-way-icon" aria-hidden="true">↗</span><p className="case-study-category">THE NEW WAY WITH VISION TECH SHILPI</p><h3>A more informed experience</h3><ul>{study.newWay.map((point) => <li key={point}>{point}</li>)}</ul></article></div></section>
    <div className="case-study-detail-grid"><section><p className="eyebrow">WHAT IT INCLUDES</p><h2>Key Features</h2><ul className="case-study-feature-list">{study.features.map((feature) => <li key={feature}><span aria-hidden="true">✦</span>{feature}</li>)}</ul></section><section><p className="eyebrow">WHY IT MATTERS</p><h2>Customer Benefits</h2><ul className="case-study-feature-list">{study.benefits.map((benefit) => <li key={benefit}><span aria-hidden="true">✓</span>{benefit}</li>)}</ul></section></div>
    <div className="case-study-back"><Link className="text-link" href="/case-studies">← All case studies</Link><Link className="button" href="/contact">Discuss your project <span aria-hidden="true">↗</span></Link></div>
  </main></SiteFrame>;
}
