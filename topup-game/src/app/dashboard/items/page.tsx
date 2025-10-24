export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";

export default async function ItemsAdminPage() {
  const items = await prisma.item.findMany({ include: { game: true }, orderBy: { updatedAt: "desc" } });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Kelola Item</h1>
      <div className="grid gap-3">
        {items.map((it) => (
          <form key={it.id} action={`/dashboard/items/${it.id}/update`} method="POST" className="border border-neutral-800 rounded p-4 grid sm:grid-cols-5 gap-3 items-center">
            <div className="sm:col-span-2">
              <div className="font-medium">{it.game.name} · {it.name}</div>
              <div className="text-sm text-neutral-400">Qty {it.quantity}</div>
            </div>
            <div>
              <input name="priceToday" defaultValue={it.priceToday} className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2" />
            </div>
            <div className="text-sm">{it.active ? "Aktif" : "Nonaktif"}</div>
            <button className="bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2">Simpan</button>
          </form>
        ))}
      </div>
    </div>
  );
}
