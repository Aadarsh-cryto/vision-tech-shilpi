import Link from "next/link";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [projects, services, caseStudies, inquiries, unpublished] = await Promise.all([
    db.project.count({ where: { archived: false } }),
    db.service.count({ where: { archived: false } }),
    db.caseStudy.count({ where: { archived: false } }),
    db.contactInquiry.count({ where: { status: "NEW" } }),
    db.project.count({ where: { published: false, archived: false } }),
  ]);
  const cards = [["Projects", projects, "/admin/projects"], ["Services", services, "/admin/services"], ["Case studies", caseStudies, "/admin/case-studies"], ["New inquiries", inquiries, "/admin/inquiries"]] as const;
  return <><header className="admin-page-head"><div><p className="eyebrow">CONTENT WORKSPACE</p><h1>Overview</h1><p>Manage your published stories and incoming inquiries.</p></div><Link className="button" href="/">View website <span>↗</span></Link></header><section className="admin-stat-grid">{cards.map(([label, value, href]) => <Link href={href} className="admin-stat" key={label}><span>{label}</span><strong>{value}</strong><small>Manage {label.toLowerCase()} ↗</small></Link>)}</section><section className="admin-section admin-welcome"><p className="eyebrow">PUBLISHING</p><h2>{unpublished} project{unpublished === 1 ? "" : "s"} waiting to be published</h2><p>Draft content stays private until it is marked as published.</p><Link className="text-link" href="/admin/projects">Review projects <span>→</span></Link></section></>;
}
