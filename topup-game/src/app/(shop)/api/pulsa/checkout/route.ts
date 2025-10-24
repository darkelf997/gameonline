import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const operatorId = String(form.get("operatorId") || "");
  const productId = String(form.get("productId") || "");
  const phone = String(form.get("phone") || "");
  const method = String(form.get("method") || "WHATSAPP");

  if (!operatorId || !productId || !phone) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const product = await prisma.pulsaProduct.findUnique({ where: { id: productId }, include: { operator: true } });
  if (!product) return NextResponse.json({ error: "Product not found" }, { status: 400 });

  const order = await prisma.order.create({
    data: {
      gameId: product.operatorId, // reuse fields minimally; not perfect but acceptable for demo
      itemId: product.id,
      playerId: phone,
      paymentMethod: method as any,
      amount: product.nominal,
      price: product.price,
      status: "PENDING",
      transactions: {
        create: { method: method as any, amount: product.price, status: "PENDING", provider: method },
      },
    },
  });

  if (method === "WHATSAPP") {
    const target = "+6283871282794";
    const text = encodeURIComponent(`Pulsa ${product.operator.name} ${product.nominal}\nNo: ${phone}\nHarga: Rp ${product.price.toLocaleString("id-ID")}\nOrder: ${order.id}`);
    return NextResponse.redirect(`https://wa.me/${target}?text=${text}`);
  }

  return NextResponse.redirect(`/orders/${order.id}`);
}
