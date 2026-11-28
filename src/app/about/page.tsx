import { SiteFrame } from "@/components/SiteFrame";
import { AboutMotion } from "@/components/AboutMotion";
import "./about.css";

export const dynamic = "force-dynamic";

const differentiators = [
  {
    title: "Real Estate Focus",
    description: "Technology designed around property discovery, customer enquiries and sales workflows.",
  },
  {
    title: "Connected Experiences",
    description: "Bringing property websites, visualization and customer communication together.",
  },
  {
    title: "Practical Innovation",
    description: "Building useful digital solutions that make property information easier to explore and business processes easier to manage.",
  },
];

export default function AboutPage() {
  return (
    <SiteFrame>
      <AboutMotion><main className="about-page">
        <header className="about-intro wrap">
          <p className="eyebrow" data-about-reveal="fade">ABOUT VISION TECH SHILPI</p>
          <h1 data-about-reveal="rise">We Understand Real Estate. We Build Its <span className="about-heading-accent">Digital Future.</span></h1>
          <p className="about-lede" data-about-reveal="rise-delayed">Vision Tech Shilpi combines technology, design and innovation to help real estate businesses present properties better, connect with customers and simplify everyday operations.</p>
        </header>

        <section className="about-purpose wrap" aria-label="Our mission and vision">
          <article className="about-purpose-item" data-about-reveal="from-right">
            <p className="eyebrow">OUR MISSION</p>
            <h2>Make every experience simpler.</h2>
            <p>To simplify real estate experiences through useful technology, intuitive design and connected digital solutions.</p>
          </article>
          <article className="about-purpose-item" data-about-reveal="from-left">
            <p className="eyebrow">OUR VISION</p>
            <h2>A more connected property future.</h2>
            <p>To help real estate businesses embrace a smarter, more accessible and digitally connected future.</p>
          </article>
        </section>

        <section className="about-difference wrap" aria-labelledby="about-difference-title">
          <div className="about-difference-heading">
            <p className="eyebrow">WHAT GUIDES OUR WORK</p>
            <h2 id="about-difference-title">Why Vision Tech Shilpi<span>?</span></h2>
          </div>
          <div className="about-difference-grid">
            {differentiators.map((item, index) => (
              <article className="about-difference-item" data-about-reveal={`item-${index + 1}`} key={item.title}>
                <span className="about-difference-index" aria-hidden="true">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main></AboutMotion>
    </SiteFrame>
  );
}
