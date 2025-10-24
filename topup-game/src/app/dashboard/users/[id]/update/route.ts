import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const form = await req.formData();
  const role = String(form.get("role"));
  const credits = Number(form.get("credits"));
  await prisma.user.update({ where: { id }, data: { role: role as any, credits } });
  return NextResponse.redirect(new URL("/dashboard/users", req.url));
}
