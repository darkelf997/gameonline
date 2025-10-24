import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const form = await req.formData();
  const priceToday = Number(form.get("priceToday"));
  if (Number.isNaN(priceToday)) return NextResponse.json({ error: "Invalid price" }, { status: 400 });
  await prisma.item.update({ where: { id }, data: { priceToday } });
  return NextResponse.redirect(new URL("/dashboard/items", req.url));
}
