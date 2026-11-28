import Link from "next/link";
import { SiteFrame } from "@/components/SiteFrame";
import { ContactInquiryForm } from "./ContactInquiryForm";
import "./contact.css";

export const dynamic = "force-dynamic";

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ sent?: string; error?: string }> }) {
  const params = await searchParams;
  return <SiteFrame><main className="contact-page wrap">
    <section className="contact-layout" aria-labelledby="contact-title">
      <div className="contact-copy">
        <p className="eyebrow">LET’S BUILD WHAT’S NEXT</p>
        <h1 id="contact-title">Have a property project in mind? <em>Let’s make it possible.</em></h1>
        <p className="contact-lede">Tell us what you’re working on. We’ll help you explore the right digital approach for your property, your customers, and your team.</p>

        <div className="contact-offerings">
          <p className="contact-kicker">PROPERTY TECHNOLOGY, MADE PRACTICAL</p>
          <p>Interactive plot layouts · 3D visualization · Property websites · CRM · WhatsApp automation</p>
        </div>

        <div className="contact-direct">
          <p className="contact-kicker">PREFER TO REACH OUT DIRECTLY?</p>
          <Link href="mailto:visiontechshilpi@gmail.com">visiontechshilpi@gmail.com</Link>
          <Link href="tel:7735553000">7735553000</Link>
        </div>
      </div>

      <div className="contact-form-panel">
        <div className="contact-form-heading">
          <p className="eyebrow">PROJECT ENQUIRY</p>
          <h2>Tell us a little more.</h2>
          <p>Share a few details and your enquiry will be sent to our team for review.</p>
        </div>
        <ContactInquiryForm sent={params.sent === "1"} error={params.error} />
      </div>
    </section>
  </main></SiteFrame>;
}
