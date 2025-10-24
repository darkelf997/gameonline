import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function GamesPage() {
  const games = await prisma.game.findMany({ where: { active: true }, orderBy: { name: "asc" } });
  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-semibold">Pilih Game</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {games.map((g) => (
          <Link key={g.id} href={`/games/${g.slug}`} className="rounded-xl border border-zinc-900 bg-zinc-950 p-5 hover:border-zinc-700">
            <div className="text-lg font-medium">{g.name}</div>
            <div className="mt-1 text-sm text-zinc-400">Top up cepat dan aman</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
