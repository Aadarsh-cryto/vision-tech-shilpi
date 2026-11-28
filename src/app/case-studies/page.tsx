import { CaseStudiesScroll } from "@/components/CaseStudiesScroll";
import { SiteFrame } from "@/components/SiteFrame";
import { caseStudies, caseStudiesIntro } from "@/lib/case-studies";
import "./case-studies.css";

export const dynamic = "force-dynamic";

export default function CaseStudiesPage() {
  return <SiteFrame><section className="wrap case-studies-page-intro"><p className="eyebrow">CASE STUDIES</p><h1>Ideas brought into the real world.</h1><p className="case-studies-intro">{caseStudiesIntro}</p></section><section className="section wrap case-studies-section" aria-label="Featured case studies"><CaseStudiesScroll studies={caseStudies} /></section></SiteFrame>;
}
