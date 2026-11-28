import { archiveContent, saveContent } from "@/app/admin/actions";

type Kind = "projects" | "services" | "products" | "case-studies";
type Entry = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description?: string;
  body?: string;
  imageUrl?: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  socialImageUrl: string | null;
  icon?: string | null;
  published: boolean;
};

function ContentForm({ kind, entry }: { kind: Kind; entry?: Entry }) {
  const bodyKey = kind === "case-studies" ? "body" : "description";
  return (
    <form action={saveContent} className="admin-edit-card" id={entry?.id}>
      <input type="hidden" name="kind" value={kind} />
      {entry && <input type="hidden" name="id" value={entry.id} />}
      <div className="admin-form-grid">
        <label>Title<input name="title" defaultValue={entry?.title} required maxLength={160} /></label>
        <label>Slug<input name="slug" defaultValue={entry?.slug} required maxLength={180} pattern="[a-z0-9]+(-[a-z0-9]+)*" /></label>
        {kind === "services" && <label>Icon<input name="icon" defaultValue={entry?.icon ?? ""} maxLength={40} /></label>}
        <label className="admin-wide">Short summary<textarea name="summary" defaultValue={entry?.summary} required maxLength={500} rows={2} /></label>
        <label className="admin-wide">{kind === "case-studies" ? "Case study" : "Description"}<textarea name={bodyKey} defaultValue={entry?.description ?? entry?.body} required maxLength={20000} rows={5} /></label>
        <label>Image URL<input name="imageUrl" type="text" defaultValue={entry?.imageUrl ?? ""} placeholder="https://… or /uploads/file.jpg" /></label>
        <label>Social image URL<input name="socialImageUrl" type="text" defaultValue={entry?.socialImageUrl ?? ""} placeholder="https://… or /uploads/file.jpg" /></label>
        <label>SEO title<input name="metaTitle" defaultValue={entry?.metaTitle ?? ""} maxLength={180} /></label>
        <label>SEO description<input name="metaDescription" defaultValue={entry?.metaDescription ?? ""} maxLength={500} /></label>
      </div>
      <div className="admin-form-actions"><label className="admin-check"><input type="checkbox" name="published" defaultChecked={entry?.published} /> Published</label><button className="button" type="submit">{entry ? "Save changes" : "Create content"}</button></div>
    </form>
  );
}

export function ContentManager({ kind, title, entries, error, saved, archived }: { kind: Kind; title: string; entries: Entry[]; error?: string; saved?: boolean; archived?: boolean }) {
  return <>
    {saved && <p role="status" className="form-success">Content saved.</p>}
    {archived && <p role="status" className="form-success">Content archived.</p>}
    {error && <p role="alert" className="form-error">{error === "duplicate" ? "That slug is already in use." : "Please check the required fields and try again."}</p>}
    <section className="admin-section"><h2>Create {title.toLowerCase().replace(/s$/, "")}</h2><ContentForm kind={kind} /></section>
    <section className="admin-section"><h2>Current {title} <span className="admin-count">{entries.length}</span></h2>
      {entries.length === 0 ? <div className="admin-empty">No content yet. Create the first entry above.</div> : <div className="admin-content-list">{entries.map((entry) => <article className="admin-entry" key={entry.id}><div className="admin-entry-head"><div><h3>{entry.title}</h3><p>/{entry.slug} · {entry.published ? "Published" : "Draft"}</p></div><form action={archiveContent}><input type="hidden" name="kind" value={kind} /><input type="hidden" name="id" value={entry.id} /><button className="admin-archive" type="submit">Archive</button></form></div><details><summary>Edit content, image and SEO</summary><ContentForm kind={kind} entry={entry} /></details></article>)}</div>}
    </section>
  </>;
}
