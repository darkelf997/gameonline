import { prisma } from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function GamePage({ params }: { params: { slug: string } }) {
  const game = await prisma.game.findUnique({
    where: { slug: params.slug },
    include: { items: { where: { active: true } }, servers: true },
  });
  if (!game) return notFound();

  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-semibold">{game.name}</h1>
      <form action="/checkout" className="mt-6 grid gap-4 rounded-2xl border border-zinc-900 bg-zinc-950 p-6">
        <input type="hidden" name="gameId" value={game.id} />
        <label className="text-sm text-zinc-400">ID Akun/Game</label>
        <input name="gameUserId" placeholder="Masukkan ID" className="rounded-md bg-zinc-900 p-3 outline-none ring-1 ring-zinc-800 focus:ring-zinc-600" required />
        {game.servers.length > 0 && (
          <div>
            <label className="text-sm text-zinc-400">Server</label>
            <select name="serverId" className="mt-1 w-full rounded-md bg-zinc-900 p-3 outline-none ring-1 ring-zinc-800 focus:ring-zinc-600">
              {game.servers.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
        )}
        <div>
          <label className="text-sm text-zinc-400">Pilih Item</label>
          <select name="itemId" className="mt-1 w-full rounded-md bg-zinc-900 p-3 outline-none ring-1 ring-zinc-800 focus:ring-zinc-600">
            {game.items.map((i) => (
              <option key={i.id} value={i.id}>{i.name}</option>
            ))}
          </select>
        </div>
        <button className="rounded-md bg-zinc-100 px-4 py-2 text-zinc-900">Lanjutkan</button>
      </form>
      <div className="mt-4">
        <Link href="/">Kembali</Link>
      </div>
    </div>
  );
}
