import Link from "next/link";
import { db } from "@/lib/db";
import { PageIntro, SiteFrame } from "@/components/SiteFrame";
import { SolutionsShowcase } from "@/components/SolutionsShowcase";
import { getSolutionCards } from "@/lib/solutions";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await db.product.findMany({ where: { published: true, archived: false }, orderBy: { createdAt: "desc" } }).catch((error: unknown) => {
    console.warn("Product catalog database content was temporarily unavailable; showing the solution catalog.", error);
    return [];
  });
  return <SiteFrame><PageIntro eyebrow="PRODUCTS" title="Our Products">Technology solutions for real estate businesses to present properties better, connect with customers, and simplify everyday operations.</PageIntro><section className="section wrap products-page-solutions" id="solutions"><div className="section-head"><div><p className="eyebrow">BUILT FOR PROPERTY JOURNEYS</p><h2>Our Solutions</h2></div><p className="section-intro">Explore five connected ways to make property discovery and everyday workflows clearer.</p></div><SolutionsShowcase solutions={getSolutionCards()} /></section>{products.length > 0 && <section className="section wrap product-catalog"><div className="section-head"><div><p className="eyebrow">PRODUCT CATALOG</p><h2>More Products</h2></div></div><div className="solution-grid">{products.map((product, i) => <article className={`solution-card card-${i + 1}`} id={product.slug} key={product.id}><div className="card-art" style={product.imageUrl ? { backgroundImage: `linear-gradient(0deg, #101326d9, #10132655), url(${JSON.stringify(product.imageUrl)})` } : undefined}><span className="card-symbol">◈</span><div className="card-lines" /></div><div className="card-copy"><h3>{product.title}</h3><p>{product.summary}</p><Link href="/contact">Ask about this product <span>↗</span></Link></div></article>)}</div></section>}</SiteFrame>;
}
