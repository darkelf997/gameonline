import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const items = await prisma.item.findMany({ where: { active: true } });
  for (const it of items) {
    const delta = Math.round(it.basePrice * (Math.random() * 0.08 - 0.04)); // -4% .. +4%
    const nextPrice = Math.max(1000, it.basePrice + delta);
    await prisma.item.update({ where: { id: it.id }, data: { priceToday: nextPrice } });
  }
  return NextResponse.json({ ok: true, repriced: items.length });
}
