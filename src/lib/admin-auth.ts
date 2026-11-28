import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

const COOKIE = "vts_admin_session";
const lifetime = 60 * 60 * 8;

function secretKey() {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value || Buffer.byteLength(value) < 32) {
    throw new Error("ADMIN_SESSION_SECRET must contain at least 32 bytes.");
  }
  return new TextEncoder().encode(value);
}

export async function createAdminSession(adminId: string) {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(adminId)
    .setIssuedAt()
    .setExpirationTime(`${lifetime}s`)
    .sign(secretKey());
}

export async function currentAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    if (!payload.sub || payload.role !== "admin") return null;
    return await db.adminUser.findUnique({ where: { id: payload.sub }, select: { id: true, email: true, name: true } });
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function setAdminCookie(token: string) {
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: lifetime,
  });
}

export async function clearAdminCookie() {
  (await cookies()).delete(COOKIE);
}
