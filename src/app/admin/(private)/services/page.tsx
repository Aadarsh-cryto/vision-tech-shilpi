import { ContentManager } from "@/components/admin/ContentManager";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ManageServices({ searchParams }: { searchParams: Promise<{ saved?: string; archived?: string; error?: string }> }) {
  const [entries, params] = await Promise.all([db.service.findMany({ where: { archived: false }, orderBy: { updatedAt: "desc" } }), searchParams]);
  return <><header className="admin-page-head"><div><p className="eyebrow">CONTENT</p><h1>Services</h1><p>Manage the services shown throughout the website.</p></div></header><ContentManager kind="services" title="Services" entries={entries} saved={Boolean(params.saved)} archived={Boolean(params.archived)} error={params.error} /></>;
}
