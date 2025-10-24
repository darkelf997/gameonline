import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { validateRequest } from "@/lib/auth";

export async function POST(req: NextRequest, ctx: { params: Promise<{ userId: string }> }) {
  const { user } = await validateRequest();
  if (!user || (user as any).role !== "ADMIN") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { userId } = await ctx.params;
  const form = await req.formData();
  const perk = String(form.get("perk") || "MEMBER") as any;
  await prisma.user.update({ where: { id: userId }, data: { perks: perk } });
  return NextResponse.redirect(new URL("/admin", req.url));
}
