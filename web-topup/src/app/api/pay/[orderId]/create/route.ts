import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(_: NextRequest, context: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await context.params;
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { payments: true } });
  if (!order) return NextResponse.json({ error: "Order tidak ditemukan" }, { status: 404 });

  const phone = process.env.PAYMENT_PHONE || "6283871282794";

  // Create placeholder payment record with status pending.
  await prisma.payment.create({
    data: {
      orderId: order.id,
      method: "GOPAY",
      amountCents: order.totalPriceCents,
      phoneNumber: phone,
      status: "PENDING",
    },
  });

  // In real integration, redirect to payment gateway.
  return NextResponse.json({ ok: true, message: "Silakan transfer ke nomor e-wallet", phone });
}
