import { ContentManager } from "@/components/admin/ContentManager";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ManageCaseStudies({ searchParams }: { searchParams: Promise<{ saved?: string; archived?: string; error?: string }> }) {
  const [entries, params] = await Promise.all([db.caseStudy.findMany({ where: { archived: false }, orderBy: { updatedAt: "desc" } }), searchParams]);
  return <><header className="admin-page-head"><div><p className="eyebrow">CONTENT</p><h1>Case studies</h1><p>Share project outcomes when the data is verified.</p></div></header><ContentManager kind="case-studies" title="Case studies" entries={entries} saved={Boolean(params.saved)} archived={Boolean(params.archived)} error={params.error} /></>;
}
