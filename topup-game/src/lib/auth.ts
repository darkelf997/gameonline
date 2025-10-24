import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export type SessionUser = {
  id: string;
  email: string;
  role: "USER" | "VIP" | "RESELLER" | "ADMIN";
};

export async function getCurrentUser(): Promise<SessionUser | null> {
  const uid = (await cookies()).get("uid")?.value;
  if (!uid) return null;
  const u = await prisma.user.findUnique({ where: { id: uid } });
  if (!u) return null;
  return { id: u.id, email: u.email, role: u.role as any };
}

export async function setSessionUser(userId: string) {
  const c = await cookies();
  c.set("uid", userId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSession() {
  const c = await cookies();
  c.delete("uid");
}

export async function hashPassword(plain: string) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plain, salt);
}

export async function verifyPassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash);
}
