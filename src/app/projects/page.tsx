import Link from "next/link";
import { db } from "@/lib/db";
import { PageIntro, SiteFrame } from "@/components/SiteFrame";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await db.project.findMany({ where: { published: true, archived: false }, orderBy: { createdAt: "desc" } });
  return <SiteFrame><PageIntro eyebrow="SELECTED WORK" title="Places made more possible.">Every project begins with a vision for what a place can become.</PageIntro><section className="section wrap"><div className="project-grid">{projects.map((project) => <Link className="project-card" href={`/projects/${project.slug}`} key={project.id}><div className="project-image" style={project.imageUrl ? { backgroundImage: `linear-gradient(0deg, #080a19aa, transparent), url(${JSON.stringify(project.imageUrl)})` } : undefined}><span>VISION TECH / PROJECT</span></div><h3>{project.title}</h3><p>{project.summary}</p></Link>)}{projects.length === 0 && <p className="section-intro">Project stories will appear here as they are published.</p>}</div></section></SiteFrame>;
}
