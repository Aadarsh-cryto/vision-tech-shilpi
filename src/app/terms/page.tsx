import { PageIntro, SiteFrame } from "@/components/SiteFrame";

export const dynamic = "force-dynamic";

export default function TermsPage() {
  return <SiteFrame><PageIntro eyebrow="TERMS" title="Using this website.">These terms describe the basic conditions for using the Vision Tech Shilpi website.</PageIntro><section className="section wrap legal-copy"><h2>Website content</h2><p>Website content is provided for general information about our services. Project availability, scope, and deliverables are agreed separately in writing.</p><h2>Acceptable use</h2><p>Please do not misuse the website, interfere with its operation, or attempt to access protected areas without authorization.</p><h2>Updates</h2><p>We may update these terms as the website and our services evolve. Have a question? Please contact us.</p></section></SiteFrame>;
}
