import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { validateRequest } from "@/lib/auth";

export default async function CheckoutPage({ searchParams }: { searchParams: Record<string, string> }) {
  const { user } = await validateRequest();
  const gameId = searchParams["gameId"];
  const itemId = searchParams["itemId"];
  const serverId = searchParams["serverId"] || undefined;
  const gameUserId = searchParams["gameUserId"];
  if (!gameId || !itemId || !gameUserId) {
    redirect("/");
  }

  const item = await prisma.item.findUnique({ where: { id: itemId } });
  if (!item) redirect("/");

  const today = new Date();
  const fluctu = await prisma.priceFluctuation.findUnique({ where: { itemId_date: { itemId: item.id, date: new Date(today.getFullYear(), today.getMonth(), today.getDate()) } } }).catch(() => null);
  const unitPriceCents = fluctu?.priceCents ?? item.basePriceCents;

  const order = await prisma.order.create({
    data: {
      userId: user?.id ?? null,
      gameId,
      itemId,
      serverId,
      gameUserId,
      quantity: 1,
      unitPriceCents,
      totalPriceCents: unitPriceCents,
      status: "PENDING",
    },
  });

  redirect(`/checkout/${order.id}`);
}
