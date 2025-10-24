import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const form = await req.formData();
  const active = String(form.get("active")) === "1";
  await prisma.game.update({ where: { id }, data: { active } });
  return NextResponse.redirect(new URL("/dashboard/games", req.url));
}
