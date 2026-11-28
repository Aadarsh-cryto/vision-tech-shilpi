import { ContentManager } from "@/components/admin/ContentManager";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ManageProducts({ searchParams }: { searchParams: Promise<{ saved?: string; archived?: string; error?: string }> }) {
  const [entries, params] = await Promise.all([db.product.findMany({ where: { archived: false }, orderBy: { updatedAt: "desc" } }), searchParams]);
  return <><header className="admin-page-head"><div><p className="eyebrow">CONTENT</p><h1>Products</h1><p>Publish and maintain your product information.</p></div></header><ContentManager kind="products" title="Products" entries={entries} saved={Boolean(params.saved)} archived={Boolean(params.archived)} error={params.error} /></>;
}
