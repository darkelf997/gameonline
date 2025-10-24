import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const userId = String(form.get("userId") || "");
  const code = String(form.get("code") || "");
  const referrer = await prisma.user.findUnique({ where: { referralCode: code } });
  if (!userId || !referrer) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  await prisma.user.update({ where: { id: userId }, data: { referredById: referrer.id } });
  return NextResponse.json({ ok: true });
}
