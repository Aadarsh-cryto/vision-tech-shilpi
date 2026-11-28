import Image from "next/image";
import { removeMedia } from "@/app/admin/actions";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ManageMedia({ searchParams }: { searchParams: Promise<{ saved?: string; removed?: string; error?: string }> }) {
  const [media, params] = await Promise.all([
    db.mediaAsset.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    searchParams,
  ]);
  const errors: Record<string, string> = {
    used: "This image is currently in use. Update its content references before removing it.",
    provider: "This item belongs to another storage provider and cannot be removed here.",
    missing: "The image was already removed.",
  };
  return <><header className="admin-page-head"><div><p className="eyebrow">ASSETS</p><h1>Media library</h1><p>Upload, preview, and remove project imagery.</p></div></header><section className="admin-section"><h2>Upload an image</h2><form className="admin-edit-card media-upload-form" action="/api/admin/media" method="post" encType="multipart/form-data"><label>Image file<input type="file" name="file" accept="image/jpeg,image/png,image/webp" required /></label><label>Alternative text<input name="altText" maxLength={240} placeholder="Describe the image for accessibility" /></label><small>JPEG, PNG, or WebP, up to 5 MB. Images are stored on this server in local mode.</small><button className="button" type="submit">Upload image <span>↗</span></button></form>{params.saved && <p role="status" className="form-success">Image uploaded.</p>}{params.removed && <p role="status" className="form-success">Image removed.</p>}{params.error && <p role="alert" className="form-error">{errors[params.error] || params.error}</p>}</section><section className="admin-section"><h2>Library <span className="admin-count">{media.length}</span></h2>{media.length === 0 ? <div className="admin-empty">No images uploaded.</div> : <div className="media-grid">{media.map((asset) => <article className="media-card" key={asset.id}><div className="media-preview"><Image src={asset.url} alt={asset.altText || asset.filename} fill sizes="(max-width: 640px) 100vw, 300px" unoptimized /></div><p>{asset.altText || asset.filename}</p><small>{Math.ceil(asset.sizeBytes / 1024)} KB · {asset.contentType}</small><code>{asset.url}</code><form action={removeMedia}><input type="hidden" name="id" value={asset.id} /><button className="admin-archive" type="submit">Remove image</button></form></article>)}</div>}</section></>;
}
