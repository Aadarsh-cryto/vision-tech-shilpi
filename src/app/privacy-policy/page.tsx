import { PageIntro, SiteFrame } from "@/components/SiteFrame";

export const dynamic = "force-dynamic";

export default function PrivacyPolicyPage() {
  return <SiteFrame><PageIntro eyebrow="PRIVACY" title="Your information, handled with care.">This page explains how inquiry details are used when you contact Vision Tech Shilpi.</PageIntro><section className="section wrap legal-copy"><h2>Information you provide</h2><p>When you submit the contact form, we store the details you provide so our team can respond to your request. We do not sell inquiry information.</p><h2>How we use it</h2><p>We use inquiry details to respond, understand the service requested, and manage follow-up. Access is limited to authorized administrators.</p><h2>Retention and requests</h2><p>We retain inquiry information for as long as needed to manage the conversation and our business records. You may contact us to request access, correction, or deletion, subject to applicable requirements.</p><h2>Contact</h2><p>Use the contact page to ask a privacy question. This starter policy should be reviewed for the applicable jurisdiction and business practices before publication.</p></section></SiteFrame>;
}
