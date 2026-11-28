import Link from "next/link";
import { getNavigation } from "@/lib/site-navigation";
import { SiteNavigation } from "@/components/SiteNavigation";

export async function SiteHeader() {
  const links = await getNavigation();
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Vision Tech Shilpi home">
        <span className="brand-mark" aria-hidden="true"><span>V</span></span>
        <span className="brand-copy"><strong>VISION TECH</strong><b>SHILPI</b></span>
      </Link>
      <SiteNavigation links={links} />
      <Link className="button button-small header-cta" href="/contact">Get Started <span aria-hidden="true">↗</span></Link>
    </header>
  );
}

export function SiteFooter() {
  const quickLinks = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Products", "/products#solutions"],
    ["Case Studies", "/case-studies"],
    ["Contact", "/contact"],
  ] as const;
  const services = [
    "Interactive Plot Layouts",
    "3D Property Visualization",
    "Real Estate Websites",
    "CRM & Lead Management",
    "WhatsApp Automation",
  ];
  return (
    <footer className="site-footer">
      <div className="site-footer-main wrap">
        <section className="site-footer-company" aria-labelledby="footer-company-title">
          <Link className="brand site-footer-brand" href="/" aria-label="Vision Tech Shilpi home">
            <span className="brand-mark" aria-hidden="true"><span>V</span></span>
            <span className="brand-copy"><strong>VISION TECH</strong><b>SHILPI</b></span>
          </Link>
          <h2 id="footer-company-title" className="site-footer-sr-only">Vision Tech Shilpi</h2>
          <p>Real estate solutions built around strategy, expertise and technology. We help real estate businesses deliver better digital experiences through innovative technology and practical solutions.</p>
        </section>

        <nav className="site-footer-column" aria-label="Quick links">
          <h2>Quick Links</h2>
          <ul>{quickLinks.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
          <div className="site-footer-legal"><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </nav>

        <nav className="site-footer-column" aria-label="Our services">
          <h2>Our Services</h2>
          <ul className="site-footer-services">{services.map((service) => <li key={service}><Link href="/products#solutions">{service}</Link></li>)}</ul>
        </nav>

        <section className="site-footer-column site-footer-contact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">Get in Touch</h2>
          <address>
            <p><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><span>Nutan Chowk, Sarkanda, Bilaspur, Chhattisgarh 495001, India</span></p>
            <p><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.7a15 15 0 0 0 5.8 5.8L16 13l5 2v4a2 2 0 0 1-2 2C10 20.5 3.5 14 3 5a2 2 0 0 1 2-2Z"/></svg><a href="tel:7735553000">7735553000</a></p>
            <p><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg><a href="mailto:visiontechshilpi@gmail.com">visiontechshilpi@gmail.com</a></p>
          </address>
          <p className="site-footer-newsletter">Get the latest updates, insights and innovations from Vision Tech Shilpi.</p>
        </section>
      </div>
      <div className="site-footer-bottom">
        <div className="wrap"><p>© 2026 Vision Tech Shilpi. All rights reserved.</p><p>Building Smarter Real Estate Experiences Through Technology.</p></div>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><SiteHeader />{children}<SiteFooter /></>;
}

export function PageIntro({ eyebrow, title, children }: Readonly<{ eyebrow: string; title: string; children?: React.ReactNode }>) {
  return <section className="wrap" style={{ paddingBlock: "72px 40px" }}><p className="eyebrow">{eyebrow}</p><h1 style={{ fontSize: "clamp(42px, 6vw, 66px)", maxWidth: 850 }}>{title}</h1>{children && <p className="hero-intro">{children}</p>}</section>;
}
