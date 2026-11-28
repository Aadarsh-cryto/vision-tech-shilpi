import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";

const accepted = new Map([
  ["image/jpeg", { ext: "jpg", signature: (b: Buffer) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff }],
  ["image/png", { ext: "png", signature: (b: Buffer) => b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) }],
  ["image/webp", { ext: "webp", signature: (b: Buffer) => b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP" }],
]);

export class MediaInputError extends Error {}

export async function storeImage(file: File) {
  const provider = process.env.MEDIA_STORAGE_PROVIDER || "local";
  if (provider !== "local") throw new MediaInputError(`Media provider "${provider}" is not configured.`);
  if (file.size <= 0 || file.size > 5 * 1024 * 1024) throw new MediaInputError("Images must be no larger than 5 MB.");
  const type = accepted.get(file.type);
  if (!type) throw new MediaInputError("Upload a JPEG, PNG, or WebP image.");
  const bytes = Buffer.from(await file.arrayBuffer());
  if (!type.signature(bytes)) throw new MediaInputError("The image content does not match its file type.");

  const filename = `${randomUUID()}.${type.ext}`;
  const directory = join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, filename), bytes, { flag: "wx", mode: 0o644 });
  return { filename, url: `/uploads/${filename}`, contentType: file.type, sizeBytes: bytes.byteLength };
}
