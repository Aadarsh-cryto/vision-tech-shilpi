import Link from "next/link";
import { logoutAdmin } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin-auth";

export default async function PrivateAdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const admin = await requireAdmin();
  return <div className="admin-shell"><aside className="admin-sidebar"><Link className="brand" href="/"><span className="brand-mark">V</span><span>VTS <b>ADMIN</b></span></Link><p className="admin-side-label">WORKSPACE</p><nav aria-label="Admin navigation"><Link href="/admin">Overview</Link><Link href="/admin/settings">Homepage settings</Link><Link href="/admin/projects">Projects</Link><Link href="/admin/services">Services</Link><Link href="/admin/products">Products</Link><Link href="/admin/case-studies">Case studies</Link><Link href="/admin/testimonials">Testimonials</Link><Link href="/admin/faqs">FAQs</Link><Link href="/admin/inquiries">Inquiries</Link><Link href="/admin/media">Media</Link></nav><div className="admin-side-bottom"><small>Signed in as<br/><b>{admin.name}</b></small><form action={logoutAdmin}><button type="submit">Sign out ↗</button></form></div></aside><main className="admin-main">{children}</main></div>;
}
