import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

function formatIDR(cents: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(cents / 100);
}

export default async function OrderPage({ params }: { params: { orderId: string } }) {
  const order = await prisma.order.findUnique({
    where: { id: params.orderId },
    include: { item: true, game: true },
  });
  if (!order) return notFound();
  const phone = process.env.PAYMENT_PHONE || "6283871282794";
  const wa = `https://wa.me/${phone}?text=` + encodeURIComponent(
    `Halo Admin, saya ingin bayar order ${order.id}\n` +
    `Game: ${order.game.name}\nItem: ${order.item.name}\nID: ${order.gameUserId}\nTotal: ${formatIDR(order.totalPriceCents)}`
  );

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6">
        <h1 className="text-xl font-semibold">Checkout</h1>
        <div className="mt-4 space-y-2 text-zinc-300">
          <p>Order ID: {order.id}</p>
          <p>Game: {order.game.name}</p>
          <p>Item: {order.item.name}</p>
          <p>ID Akun: {order.gameUserId}</p>
          <p>Total: {formatIDR(order.totalPriceCents)}</p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a className="rounded-md bg-green-500 px-4 py-2 text-center font-medium text-white" href={wa} target="_blank">Bayar via WhatsApp</a>
          <form action={`/api/pay/${order.id}/create`} method="post" className="contents">
            <button className="rounded-md bg-zinc-100 px-4 py-2 text-zinc-900">Bayar via GoPay/Dana/OVO</button>
          </form>
        </div>
        <p className="mt-3 text-sm text-zinc-500">No. pembayaran: {phone}</p>
      </div>
    </div>
  );
}
