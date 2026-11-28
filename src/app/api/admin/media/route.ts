import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { currentAdmin } from "@/lib/admin-auth";
import { MediaInputError, storeImage } from "@/lib/media-storage";
import { rm } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const admin = await currentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  const lengthHeader = request.headers.get("content-length");
  if (!lengthHeader) return NextResponse.json({ error: "Content-Length is required for image uploads" }, { status: 411 });
  const length = Number(lengthHeader);
  if (!Number.isFinite(length) || length <= 0) return NextResponse.json({ error: "Invalid upload size" }, { status: 400 });
  if (length > 5.5 * 1024 * 1024) return NextResponse.json({ error: "Image exceeds the 5 MB limit" }, { status: 413 });

  try {
    const formData = await request.formData();
    const candidate = formData.get("file");
    if (!(candidate instanceof File)) return NextResponse.json({ error: "Choose an image file" }, { status: 400 });
    const asset = await storeImage(candidate);
    const altText = String(formData.get("altText") ?? "").trim().slice(0, 240);
    try {
      await db.$transaction(async (tx) => {
        await tx.mediaAsset.create({ data: { ...asset, altText, storageKey: asset.filename } });
        await tx.auditLog.create({ data: { actorId: admin.id, action: "UPLOAD", entity: "MediaAsset", entityId: asset.filename } });
      });
    } catch (error) {
      await rm(join(process.cwd(), "public", asset.url.slice(1)), { force: true });
      throw error;
    }
    return NextResponse.redirect(new URL("/admin/media?saved=1", request.url), 303);
  } catch (error) {
    const message = error instanceof MediaInputError ? error.message : "Image upload failed. Please try again.";
    return NextResponse.redirect(new URL(`/admin/media?error=${encodeURIComponent(message.slice(0, 180))}`, request.url), 303);
  }
}
