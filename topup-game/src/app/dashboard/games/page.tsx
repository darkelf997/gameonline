export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";

export default async function GamesAdminPage() {
  const games = await prisma.game.findMany({ include: { _count: { select: { items: true } } } });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Kelola Game</h1>
      <div className="grid gap-3">
        {games.map((g) => (
          <form key={g.id} action={`/dashboard/games/${g.id}/toggle`} method="POST" className="border border-neutral-800 rounded p-4 grid sm:grid-cols-4 gap-3 items-center">
            <div className="sm:col-span-2">
              <div className="font-medium">{g.name}</div>
              <div className="text-sm text-neutral-400">{g.slug} · {g._count.items} item</div>
            </div>
            <div className="text-sm">{g.active ? "Aktif" : "Nonaktif"}</div>
            <button className="bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2" name="active" value={g.active ? "0" : "1"}>{g.active ? "Nonaktifkan" : "Aktifkan"}</button>
          </form>
        ))}
      </div>
    </div>
  );
}
