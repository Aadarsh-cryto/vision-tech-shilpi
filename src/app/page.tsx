import Link from "next/link";
import { db } from "@/lib/db";
import { defaultHomeContent, getHomeContent } from "@/lib/home-content";
import { SiteFooter, SiteHeader } from "@/components/SiteFrame";
import { SolutionsShowcase } from "@/components/SolutionsShowcase";
import { caseStudies, caseStudiesIntro } from "@/lib/case-studies";
import { getSolutionCards } from "@/lib/solutions";
import { CaseStudiesScroll } from "@/components/CaseStudiesScroll";
import "./case-studies/case-studies.css";

export const dynamic = "force-dynamic";

const defaultServices = [
  ["01", "2D Plot Maps", "Explore & plan with interactive layouts."],
  ["02", "3D Visualization", "See every space with confidence."],
  ["03", "Real Estate Websites", "Showcase projects beautifully."],
  ["04", "Real Estate CRM", "Manage leads and grow relationships."],
  ["05", "WhatsApp Automation", "Engage prospects where they are."],
];

function readWithFallback<T>(read: () => PromiseLike<T>, fallback: T, onFailure: () => void): Promise<T> {
  return Promise.resolve().then(read).catch(() => {
    onFailure();
    return fallback;
  });
}

function highlightHeadingWords(text: string) {
  return text.split(/(life\.|trust\.|reliability\.)/g).map((part, index) =>
    part === "life." || part === "trust." || part === "reliability."
      ? <em key={`${part}-${index}`}>{part}</em>
      : part,
  );
}

export default async function Home() {
  let databaseReadFailed = false;
  const read = <T,>(query: () => PromiseLike<T>, fallback: T) =>
    readWithFallback(query, fallback, () => { databaseReadFailed = true; });

  const [allServices, home, testimonials, faqs] = await Promise.all([
    read(() => db.service.findMany({ where: { published: true, archived: false }, orderBy: { createdAt: "asc" }, take: 5 }), []),
    read(() => getHomeContent(), defaultHomeContent),
    read(() => db.testimonial.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 3 }), []),
    read(() => db.fAQ.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 6 }), []),
  ]);
  if (databaseReadFailed) console.warn("Homepage database content was temporarily unavailable; fallback content is being shown.");
  const heroTitleWords = home.heroTitle.trim().split(/\s+/);
  const heroTitleLead = heroTitleWords.slice(0, -1).join(" ");
  const heroTitleLast = heroTitleWords.at(-1) ?? "";
  const heroAccent = home.heroAccent.trim();
  const heroAccentPunctuation = /[.!?]$/.test(heroAccent) ? "" : ".";
  const services = allServices.length
    ? allServices.map((service, index) => [`0${index + 1}`, service.title, service.summary] as const)
    : defaultServices;
  const solutionCards = getSolutionCards();

  return (
    <main>
      <SiteHeader />

      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="pulse" /> {home.heroEyebrow}</p>
          <h1 className="hero-heading">
            <span>{heroTitleLead || home.heroTitle}</span>
            {heroTitleLead && <span>{heroTitleLast}</span>}
            <em>{heroAccent}{heroAccentPunctuation}</em>
          </h1>
          <p className="hero-intro">{home.heroDescription}</p>
          <div className="hero-actions"><Link className="button" href={home.primaryCtaHref}>{home.primaryCtaLabel} <span aria-hidden="true">{String.fromCodePoint(0x2197)}</span></Link><Link className="text-link" href={home.secondaryCtaHref}>{home.secondaryCtaLabel} <span aria-hidden="true">{String.fromCodePoint(0x2192)}</span></Link></div>
          <div className="hero-proof"><span className="proof-icon">✳</span><span>Thoughtful technology.<br/><b>Spaces with more possibility.</b></span></div>
        </div>
        <div className="hero-art" aria-label="Abstract architectural visualization of a modern home">
          <div className="art-orbit orbit-one" aria-hidden="true">
            <span className="orbit-particle orbit-particle-purple orbit-particle-purple-a" />
            <span className="orbit-particle orbit-particle-purple orbit-particle-purple-b" />
          </div>
          <div className="art-orbit orbit-two" aria-hidden="true">
            <span className="orbit-particle orbit-particle-gold orbit-particle-gold-a" />
            <span className="orbit-particle orbit-particle-gold orbit-particle-gold-b" />
          </div>
          <div className="house"><div className="house-roof"/><div className="house-front"><i/><i/><i/></div><div className="house-side"/></div>
          <div className="art-tag tag-top"><span className="tag-dot"/> DESIGNED FOR WHAT’S NEXT</div>
          <div className="art-tag tag-bottom"><span>SPATIAL DESIGN</span><b>01 / 04</b></div>
          <span className="art-cross cross-a">＋</span><span className="art-cross cross-b">＋</span>
        </div>
        <div className="hero-index">01 <span/> 04</div>
      </section>

      <section className="service-strip" aria-label="Our services"><div className="service-track">{services.map(([n, title, desc]) => <div className="service-item" key={n}><span className="service-no">{n}</span><div><b>{title}</b><small>{desc}</small></div><span className="service-arrow">↗</span></div>)}</div></section>

      <section className="section wrap" id="products">
        <div className="section-head products-header"><div><p className="eyebrow">PRODUCTS</p><h2>Our Products</h2></div><p className="section-intro">Technology solutions that help real estate businesses present properties, connect with customers, and simplify everyday operations.</p></div>
        <div id="solutions"><div className="section-head"><div><p className="eyebrow">BUILT FOR PROPERTY JOURNEYS</p><h2>Our Solutions</h2></div></div><SolutionsShowcase solutions={solutionCards} compact={true} /></div>
        <div className="products-footer-buttons"><Link className="button" href="/products#solutions">Explore All Products <span aria-hidden="true">↗</span></Link><Link className="button" href="/contact">Custom Product <span aria-hidden="true">↗</span></Link></div>
      </section>

      <section className="statement"><div className="wrap statement-inner"><p className="eyebrow">VISION TECH SHILPI</p><p className="statement-line">{home.statementTitle} <em>{home.statementAccent}</em></p><Link className="text-link" href="/about">Get to know us <span>→</span></Link></div></section>

      <section className="section wrap case-studies-section case-studies-home"><div className="case-studies-home-heading"><div><p className="eyebrow">CASE STUDIES</p><h2>Work with a<br/><em>story to tell.</em></h2><p className="case-studies-intro">{caseStudiesIntro}</p></div><Link className="text-link" href="/case-studies">Explore case studies <span>→</span></Link></div><CaseStudiesScroll studies={caseStudies} /></section>

      <section className="section wrap value-section"><div className="section-head"><div><p className="eyebrow">{home.whyEyebrow}</p><h2>{home.whyTitle}</h2></div><p className="section-intro">{home.whyDescription}</p></div><div className="value-grid"><article><span>01</span><h3>{home.whyPointOne}</h3></article><article><span>02</span><h3>{home.whyPointTwo}</h3></article><article><span>03</span><h3>{home.whyPointThree}</h3></article></div></section>

      <section className="statement innovation-section"><div className="wrap statement-inner innovation-inner"><p className="eyebrow">{home.innovationEyebrow}</p><p className="statement-line">{highlightHeadingWords(home.innovationTitle)}</p><p className="section-intro innovation-description">{home.innovationDescription}</p></div></section>

      <section className="section wrap value-section security-section"><div className="security-copy"><p className="eyebrow">{home.securityEyebrow}</p><h2>{highlightHeadingWords(home.securityTitle)}</h2><p className="section-intro">{home.securityDescription}</p></div><div className="security-mark"><span>✳</span><p>Secure administration · Validated inputs · Server-side authorization · Responsible data handling</p></div></section>

      <section className="section wrap testimonials"><div className="section-head"><div><p className="eyebrow">CUSTOMER VOICES</p><h2>Experiences, in<br/><em>their own words.</em></h2></div></div>{testimonials.length ? <div className="testimonial-grid">{testimonials.map((item) => <blockquote key={item.id}><span>“</span><p>{item.quote}</p><footer><b>{item.name}</b>{item.role && <small>{item.role}</small>}</footer></blockquote>)}</div> : <div className="testimonial-placeholder"><span>TESTIMONIAL PLACEHOLDER</span><p>Verified customer feedback will appear here when provided.</p></div>}</section>

      {faqs.length > 0 && <section className="section wrap faq-section"><div className="section-head"><div><p className="eyebrow">GOOD TO KNOW</p><h2>Frequently asked<br/><em>questions.</em></h2></div></div><div className="faq-list">{faqs.map((faq) => <details key={faq.id}><summary>{faq.question}<span>＋</span></summary><p>{faq.answer}</p></details>)}</div></section>}

      <section className="contact-band"><div className="wrap contact-inner"><div><p className="eyebrow">{home.contactEyebrow}</p><h2>{home.contactTitle}<br/><em>{home.contactAccent}</em></h2></div><Link className="button" href="/contact">Start a conversation <span>↗</span></Link><span className="contact-orbit"/></div></section>

      <SiteFooter />
    </main>
  );
}
