import { updateInquiryStatus } from "@/app/admin/actions";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ManageInquiries() {
  const inquiries = await db.contactInquiry.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  return <><header className="admin-page-head"><div><p className="eyebrow">CONTACT</p><h1>Inquiries</h1><p>Review and update the status of contact requests.</p></div></header><section className="admin-section"><h2>Recent inquiries <span className="admin-count">{inquiries.length}</span></h2>{inquiries.length === 0 ? <div className="admin-empty">No inquiries have arrived yet.</div> : <div className="admin-content-list">{inquiries.map((item) => <article className="admin-entry" key={item.id}><div className="admin-entry-head"><div><h3>{item.name} <span className="inquiry-status">{item.status.replace("_", " ")}</span></h3><p>{item.email} · {new Date(item.createdAt).toLocaleDateString()}</p></div></div><p className="inquiry-message">{item.message}</p><small>{[item.company, item.phone, item.serviceOfInterest].filter(Boolean).join(" · ")}</small><form action={updateInquiryStatus} className="inquiry-actions"><input type="hidden" name="id" value={item.id} /><label>Status<select name="status" defaultValue={item.status}><option value="NEW">New</option><option value="IN_PROGRESS">In progress</option><option value="CLOSED">Closed</option></select></label><button className="button button-small" type="submit">Update</button></form></article>)}</div>}</section></>;
}
