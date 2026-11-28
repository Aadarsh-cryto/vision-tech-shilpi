import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
const name = process.env.ADMIN_NAME?.trim() || "Site Administrator";

if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw new Error("Set a valid ADMIN_EMAIL in .env before bootstrapping an administrator.");
}
if (!password || password.length < 12) {
  throw new Error("Set an ADMIN_PASSWORD of at least 12 characters in .env before bootstrapping an administrator.");
}

const prisma = new PrismaClient();
try {
  if (await prisma.adminUser.findUnique({ where: { email }, select: { id: true } })) {
    throw new Error("An administrator with this email already exists. Seed does not reset existing credentials.");
  }
  await prisma.adminUser.create({ data: { email, name, passwordHash: await bcrypt.hash(password, 12) } });
  console.log("Initial administrator created. Keep the credentials in your private environment file.");
} finally {
  await prisma.$disconnect();
}
