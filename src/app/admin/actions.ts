"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { rm } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { db } from "@/lib/db";
import { clearAdminCookie, createAdminSession, requireAdmin, setAdminCookie } from "@/lib/admin-auth";
import { isRateLimited } from "@/lib/rate-limit";

const kinds = ["projects", "services", "products", "case-studies"] as const;
type ContentKind = (typeof kinds)[number];

export async function loginAdmin(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length > 200) redirect("/admin/login?error=1");

  const forwarded = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim();
  const key = forwarded || "unknown";
  if (isRateLimited(`login:${key}`, 8, 15 * 60 * 1000)) redirect("/admin/login?error=1");

  let admin;
  try {
    admin = await db.adminUser.findUnique({ where: { email } });
  } catch {
    // Keep transient database outages from surfacing a Prisma stack trace in the login UI.
    redirect("/admin/login?error=unavailable");
  }
  if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) redirect("/admin/login?error=1");

  await setAdminCookie(await createAdminSession(admin.id));
  await db.auditLog.create({ data: { actorId: admin.id, action: "LOGIN", entity: "AdminUser", entityId: admin.id } });
  redirect("/admin");
}

export async function logoutAdmin() {
  const admin = await requireAdmin();
  await db.auditLog.create({ data: { actorId: admin.id, action: "LOGOUT", entity: "AdminUser", entityId: admin.id } });
  await clearAdminCookie();
  redirect("/admin/login");
}

function stringField(formData: FormData, key: string, max: number) {
  const value = String(formData.get(key) ?? "").trim();
  if (value.length > max) throw new Error(`The ${key} field is too long.`);
  return value;
}

function optionalUrl(value: string, field: string) {
  if (!value) return null;
  if (/^\/uploads\/[a-zA-Z0-9._-]+$/.test(value) && !value.includes("..")) return value;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
  } catch { /* invalid URL */ }
  throw new Error(`${field} must be an http(s) URL or a local /uploads path.`);
}

export async function saveContent(formData: FormData) {
  const admin = await requireAdmin();
  const kind = String(formData.get("kind")) as ContentKind;
  if (!kinds.includes(kind)) redirect("/admin/projects?error=invalid");
  let result: string;
  try {
    const id = stringField(formData, "id", 50);
    const title = stringField(formData, "title", 160);
    const slug = stringField(formData, "slug", 180).toLowerCase();
    const summary = stringField(formData, "summary", 500);
    const bodyKey = kind === "case-studies" ? "body" : "description";
    const body = stringField(formData, bodyKey, 20000);
    const imageUrl = optionalUrl(stringField(formData, "imageUrl", 2048), "Image URL");
    const socialImageUrl = optionalUrl(stringField(formData, "socialImageUrl", 2048), "Social image URL");
    const metaTitle = stringField(formData, "metaTitle", 180) || null;
    const metaDescription = stringField(formData, "metaDescription", 500) || null;
    const icon = kind === "services" ? stringField(formData, "icon", 40) || null : undefined;
    const publish = formData.get("published") === "on";

    if (title.length < 2 || summary.length < 3 || body.length < 3 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      redirect(`/admin/${kind}?error=invalid`);
    }
    const common = { title, slug, summary, imageUrl, socialImageUrl, metaTitle, metaDescription, published: publish, archived: false };
    result = await db.$transaction(async (tx) => {
      let entityId: string;
      if (kind === "projects") {
        const data = { ...common, description: body };
        entityId = id ? (await tx.project.update({ where: { id }, data })).id : (await tx.project.create({ data })).id;
      } else if (kind === "services") {
        const data = { ...common, description: body, icon };
        entityId = id ? (await tx.service.update({ where: { id }, data })).id : (await tx.service.create({ data })).id;
      } else if (kind === "products") {
        const data = { ...common, description: body };
        entityId = id ? (await tx.product.update({ where: { id }, data })).id : (await tx.product.create({ data })).id;
      } else {
        const data = { ...common, body };
        entityId = id ? (await tx.caseStudy.update({ where: { id }, data })).id : (await tx.caseStudy.create({ data })).id;
      }
      await tx.auditLog.create({ data: { actorId: admin.id, action: id ? "UPDATE" : "CREATE", entity: kind, entityId } });
      return entityId;
    });
  } catch (error) {
    const code = (error as { code?: string })?.code;
    redirect(`/admin/${kind}?error=${code === "P2002" ? "duplicate" : "invalid"}`);
  }

  revalidatePath("/", "layout");
  revalidatePath(`/${kind}`, "layout");
  revalidatePath(`/${kind === "case-studies" ? "case-studies" : kind}/[slug]`, "page");
  revalidatePath(`/admin/${kind}`);
  redirect(`/admin/${kind}?saved=1#${result}`);
}

export async function archiveContent(formData: FormData) {
  const admin = await requireAdmin();
  const kind = String(formData.get("kind")) as ContentKind;
  const id = stringField(formData, "id", 50);
  if (!kinds.includes(kind) || !id) throw new Error("Invalid archive request.");
  await db.$transaction(async (tx) => {
    if (kind === "projects") await tx.project.update({ where: { id }, data: { archived: true, published: false } });
    else if (kind === "services") await tx.service.update({ where: { id }, data: { archived: true, published: false } });
    else if (kind === "products") await tx.product.update({ where: { id }, data: { archived: true, published: false } });
    else await tx.caseStudy.update({ where: { id }, data: { archived: true, published: false } });
    await tx.auditLog.create({ data: { actorId: admin.id, action: "ARCHIVE", entity: kind, entityId: id } });
  });
  revalidatePath("/", "layout");
  revalidatePath(`/admin/${kind}`);
  redirect(`/admin/${kind}?archived=1`);
}

export async function updateInquiryStatus(formData: FormData) {
  const admin = await requireAdmin();
  const id = stringField(formData, "id", 50);
  const status = stringField(formData, "status", 30);
  if (!id || !["NEW", "IN_PROGRESS", "CLOSED"].includes(status)) throw new Error("Invalid inquiry update.");
  await db.$transaction(async (tx) => {
    await tx.contactInquiry.update({ where: { id }, data: { status } });
    await tx.auditLog.create({ data: { actorId: admin.id, action: "UPDATE_STATUS", entity: "ContactInquiry", entityId: id } });
  });
  revalidatePath("/admin/inquiries");
  redirect("/admin/inquiries?saved=1");
}

export async function removeMedia(formData: FormData) {
  const admin = await requireAdmin();
  const id = stringField(formData, "id", 50);
  const media = await db.mediaAsset.findUnique({ where: { id } });
  if (!media) redirect("/admin/media?error=missing");
  if (!media.url.startsWith("/uploads/") || media.url.includes("..")) redirect("/admin/media?error=provider");

  const [projects, services, products, caseStudies] = await Promise.all([
    db.project.count({ where: { OR: [{ imageUrl: media.url }, { socialImageUrl: media.url }] } }),
    db.service.count({ where: { OR: [{ imageUrl: media.url }, { socialImageUrl: media.url }] } }),
    db.product.count({ where: { OR: [{ imageUrl: media.url }, { socialImageUrl: media.url }] } }),
    db.caseStudy.count({ where: { OR: [{ imageUrl: media.url }, { socialImageUrl: media.url }] } }),
  ]);
  if (projects + services + products + caseStudies > 0) redirect("/admin/media?error=used");

  await db.$transaction(async (tx) => {
    await tx.mediaAsset.delete({ where: { id } });
    await tx.auditLog.create({ data: { actorId: admin.id, action: "DELETE", entity: "MediaAsset", entityId: id } });
  });
  const uploadRoot = resolve(process.cwd(), "public", "uploads");
  const filePath = resolve(process.cwd(), "public", media.url.slice(1));
  if (!filePath.startsWith(uploadRoot + sep)) throw new Error("Invalid media path.");
  await rm(filePath, { force: true });
  revalidatePath("/admin/media");
  revalidatePath("/", "layout");
  redirect("/admin/media?removed=1");
}

const homeSettingKeys = [
  "heroEyebrow", "heroTitle", "heroAccent", "heroDescription", "primaryCtaLabel", "primaryCtaHref",
  "secondaryCtaLabel", "secondaryCtaHref", "solutionsEyebrow", "solutionsTitle", "solutionsAccent",
  "solutionsDescription", "statementTitle", "statementAccent", "contactEyebrow", "contactTitle",
  "contactAccent", "footerTagline", "whyEyebrow", "whyTitle", "whyDescription", "whyPointOne",
  "whyPointTwo", "whyPointThree", "innovationEyebrow", "innovationTitle", "innovationDescription",
  "securityEyebrow", "securityTitle", "securityDescription",
] as const;

export async function saveHomepageSettings(formData: FormData) {
  const admin = await requireAdmin();
  const value: Record<string, string> = {};
  for (const key of homeSettingKeys) {
    const field = stringField(formData, key, 600);
    if (!field) redirect("/admin/settings?error=required");
    value[key] = field;
  }
  for (const key of ["primaryCtaHref", "secondaryCtaHref"] as const) {
    if (!value[key].startsWith("/") || value[key].startsWith("//")) redirect("/admin/settings?error=link");
  }
  await db.$transaction(async (tx) => {
    await tx.siteSetting.upsert({ where: { key: "homepage" }, create: { key: "homepage", value }, update: { value } });
    await tx.auditLog.create({ data: { actorId: admin.id, action: "UPDATE", entity: "SiteSetting", entityId: "homepage" } });
  });
  revalidatePath("/", "page");
  redirect("/admin/settings?saved=1");
}

export async function saveTestimonial(formData: FormData) {
  const admin = await requireAdmin();
  const id = stringField(formData, "id", 50);
  const name = stringField(formData, "name", 120);
  const role = stringField(formData, "role", 160) || null;
  const quote = stringField(formData, "quote", 2000);
  const published = formData.get("published") === "on";
  if (name.length < 2 || quote.length < 10) redirect("/admin/testimonials?error=invalid");
  const testimonial = id
    ? await db.testimonial.update({ where: { id }, data: { name, role, quote, published } })
    : await db.testimonial.create({ data: { name, role, quote, published } });
  await db.auditLog.create({ data: { actorId: admin.id, action: id ? "UPDATE" : "CREATE", entity: "Testimonial", entityId: testimonial.id } });
  revalidatePath("/", "page");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?saved=1");
}

export async function saveNavigation(formData: FormData) {
  const admin = await requireAdmin();
  const raw = stringField(formData, "links", 1200);
  const allowed = new Set(["/", "/solutions", "/products", "/projects", "/case-studies", "/about", "/contact"]);
  const links = raw.split(/\r?\n/).filter(Boolean).map((line) => {
    const [label = "", href = ""] = line.split("|").map((part) => part.trim());
    return { label, href };
  });
  if (!links.length || links.length > 7 || links.some(({ label, href }) => label.length < 2 || label.length > 40 || !allowed.has(href)) || new Set(links.map(({ href }) => href)).size !== links.length) {
    redirect("/admin/settings?error=navigation");
  }
  await db.$transaction(async (tx) => {
    await tx.siteSetting.upsert({ where: { key: "navigation" }, create: { key: "navigation", value: links }, update: { value: links } });
    await tx.auditLog.create({ data: { actorId: admin.id, action: "UPDATE", entity: "SiteSetting", entityId: "navigation" } });
  });
  revalidatePath("/", "layout");
  redirect("/admin/settings?navigationSaved=1");
}

export async function saveFaq(formData: FormData) {
  const admin = await requireAdmin();
  const id = stringField(formData, "id", 50);
  const question = stringField(formData, "question", 300);
  const answer = stringField(formData, "answer", 5000);
  const sortOrder = Number(formData.get("sortOrder"));
  const published = formData.get("published") === "on";
  if (question.length < 5 || answer.length < 5 || !Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 9999) redirect("/admin/faqs?error=invalid");
  const faq = id
    ? await db.fAQ.update({ where: { id }, data: { question, answer, sortOrder, published } })
    : await db.fAQ.create({ data: { question, answer, sortOrder, published } });
  await db.auditLog.create({ data: { actorId: admin.id, action: id ? "UPDATE" : "CREATE", entity: "FAQ", entityId: faq.id } });
  revalidatePath("/", "page");
  revalidatePath("/admin/faqs");
  redirect("/admin/faqs?saved=1");
}
