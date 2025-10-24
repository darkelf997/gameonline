import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { validateRequest } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { user } = await validateRequest();
  if (!user || (user as any).role !== "ADMIN") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const targetId = String(form.get("userId"));
  const amount = Number(form.get("amount") || 0);
  if (!targetId || !Number.isFinite(amount)) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  await prisma.user.update({ where: { id: targetId }, data: { credits: { increment: amount } } });
  return NextResponse.redirect(new URL("/admin", req.url));
}
