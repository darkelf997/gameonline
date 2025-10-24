import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const userId = String(form.get("userId"));
  const amount = Number(form.get("amount"));
  const note = String(form.get("note") || "");
  if (!userId || Number.isNaN(amount)) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  await prisma.$transaction([
    prisma.creditTransaction.create({ data: { userId, amount, type: amount >= 0 ? "EARN" : "SPEND", note } }),
    prisma.user.update({ where: { id: userId }, data: { credits: { increment: amount } } }),
  ]);
  return NextResponse.redirect(new URL("/dashboard/credits", req.url));
}
