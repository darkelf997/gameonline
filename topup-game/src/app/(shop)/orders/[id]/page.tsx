import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { confirmPayment } from "./actions";

export const dynamic = "force-dynamic";

export default async function OrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await prisma.order.findUnique({ where: { id }, include: { game: true, item: true, transactions: true } });
  if (!order) return notFound();
  const phone = "+6283871282794";
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Order #{order.id.slice(0, 8)}</h1>
      <div className="border border-neutral-800 rounded p-4 space-y-2">
        <div className="text-neutral-300">Game: {order.game.name}</div>
        <div className="text-neutral-300">Item: {order.item.name}</div>
        <div className="text-neutral-300">ID: {order.playerId}</div>
        {order.serverId && <div className="text-neutral-300">Server: {order.serverId}</div>}
        <div className="text-neutral-300">Total: Rp {order.price.toLocaleString("id-ID")}</div>
      </div>
      <div className="border border-neutral-800 rounded p-4">
        <div className="font-medium mb-2">Instruksi Pembayaran</div>
        <ul className="list-disc ml-5 text-neutral-300 text-sm space-y-1">
          <li>Transfer ke e-wallet: GoPay / DANA / OVO</li>
          <li>Nomor tujuan: {phone}</li>
          <li>Nominal: Rp {order.price.toLocaleString("id-ID")} (pastikan sesuai)</li>
          <li>Berikan catatan: Order {order.id}</li>
        </ul>
        <form action={async () => {
          'use server';
          await confirmPayment(order.id);
        }} className="mt-4">
          <button className="bg-emerald-600 hover:bg-emerald-500 text-white rounded px-4 py-2">Saya sudah bayar (auto-confirm)</button>
        </form>
      </div>
    </div>
  );
}
