"use server";

import { prisma } from "@/lib/prisma";

export async function confirmPayment(orderId: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { transactions: true } });
  if (!order) throw new Error("Order not found");
  // Simulate auto payment confirmation for demo
  await prisma.paymentTransaction.updateMany({ where: { orderId }, data: { status: "SUCCESS" } });
  await prisma.order.update({ where: { id: orderId }, data: { status: "PAID" } });
}
