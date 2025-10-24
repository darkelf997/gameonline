import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const gameId = String(form.get("gameId") || "");
  const itemId = String(form.get("itemId") || "");
  const playerId = String(form.get("playerId") || "");
  const serverId = String(form.get("serverId") || "");
  const method = String(form.get("method") || "WHATSAPP");

  if (!gameId || !itemId || !playerId) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const game = await prisma.game.findUnique({ where: { id: gameId } });
  const item = await prisma.item.findUnique({ where: { id: itemId } });
  if (!game || !item || item.gameId !== game.id) {
    return NextResponse.json({ error: "Game/Item not found" }, { status: 400 });
  }

  const order = await prisma.order.create({
    data: {
      gameId: game.id,
      itemId: item.id,
      playerId,
      serverId: serverId || undefined,
      paymentMethod: method as any,
      amount: item.quantity || 1,
      price: item.priceToday,
      status: "PENDING",
      transactions: {
        create: {
          method: method as any,
          amount: item.priceToday,
          status: method === "WHATSAPP" ? "PENDING" : "PENDING",
          provider: method,
        },
      },
    },
    include: { transactions: true },
  });

  if (method === "WHATSAPP") {
    const phone = "+6283871282794";
    const text = encodeURIComponent(
      `TopUp ${game.name}\nItem: ${item.name}\nID: ${playerId}${serverId ? `\nServer: ${serverId}` : ""}\nHarga: Rp ${item.priceToday.toLocaleString("id-ID")}\nOrder: ${order.id}`
    );
    const wa = `https://wa.me/${phone}?text=${text}`;
    return NextResponse.redirect(wa);
  }

  // For e-wallets, show instructions page
  return NextResponse.redirect(`/orders/${order.id}`);
}
