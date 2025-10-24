import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST() {
  // Randomize daily prices within +/- 5%
  const items = await prisma.item.findMany({ where: { active: true }, select: { id: true, basePriceCents: true } });
  const today = new Date();
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  for (const it of items) {
    const delta = (Math.random() * 0.1 - 0.05); // -5%..+5%
    const price = Math.max(100, Math.round(it.basePriceCents * (1 + delta)));
    await prisma.priceFluctuation.upsert({
      where: { itemId_date: { itemId: it.id, date } },
      create: { itemId: it.id, date, priceCents: price },
      update: { priceCents: price },
    });
  }

  return NextResponse.json({ ok: true, updated: items.length });
}
