import { prisma } from "@/lib/prisma";
import Link from "next/link";
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [orders, items, users] = await Promise.all([
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.item.count(),
    prisma.user.count(),
  ]);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="border border-neutral-800 rounded p-4">
          <div className="text-neutral-400 text-sm">Orders (latest)</div>
          <div className="mt-2 space-y-2 text-sm">
            {orders.map((o) => (
              <div key={o.id} className="flex justify-between">
                <span>#{o.id.slice(0, 8)}</span>
                <span>{o.status}</span>
              </div>
            ))}
            {orders.length === 0 && <div className="text-neutral-500">Belum ada order</div>}
          </div>
        </div>
        <div className="border border-neutral-800 rounded p-4">
          <div className="text-neutral-400 text-sm">Items</div>
          <div className="text-2xl font-semibold mt-2">{items}</div>
        </div>
        <div className="border border-neutral-800 rounded p-4">
          <div className="text-neutral-400 text-sm">Users</div>
          <div className="text-2xl font-semibold mt-2">{users}</div>
        </div>
      </div>
      <div className="flex gap-3">
        <Link href="/dashboard/games" className="bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2">Kelola Game</Link>
        <Link href="/dashboard/items" className="bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2">Kelola Item</Link>
        <Link href="/dashboard/users" className="bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2">Kelola Users</Link>
        <Link href="/dashboard/credits" className="bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2">Add Credits</Link>
      </div>
    </div>
  );
}
