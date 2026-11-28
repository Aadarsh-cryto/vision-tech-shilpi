import { db } from "@/lib/db";
import { PageIntro, SiteFrame } from "@/components/SiteFrame";
import { SolutionsShowcase } from "@/components/SolutionsShowcase";
import { getSolutionCards } from "@/lib/solutions";

export const dynamic = "force-dynamic";

export default async function SolutionsPage() {
  const services = await db.service.findMany({
    where: { published: true, archived: false },
    orderBy: { createdAt: "asc" },
    take: 5,
  }).catch(() => []);

  return (
    <SiteFrame>
      <PageIntro eyebrow="OUR SOLUTIONS" title="A complete PropTech ecosystem.">
        Technology for every stage of the property journey.
      </PageIntro>
      <section className="section wrap" id="solutions">
        <SolutionsShowcase solutions={getSolutionCards(services)} />
      </section>
    </SiteFrame>
  );
}
