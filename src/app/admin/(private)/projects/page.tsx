import { ContentManager } from "@/components/admin/ContentManager";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ManageProjects({ searchParams }: { searchParams: Promise<{ saved?: string; archived?: string; error?: string }> }) {
  const [entries, params] = await Promise.all([db.project.findMany({ where: { archived: false }, orderBy: { updatedAt: "desc" } }), searchParams]);
  return <><header className="admin-page-head"><div><p className="eyebrow">CONTENT</p><h1>Projects</h1><p>Create, edit, publish, and archive project stories.</p></div></header><ContentManager kind="projects" title="Projects" entries={entries} saved={Boolean(params.saved)} archived={Boolean(params.archived)} error={params.error} /></>;
}
