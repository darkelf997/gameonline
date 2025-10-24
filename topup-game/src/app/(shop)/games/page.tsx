export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function GamesPage() {
  const games = await prisma.game.findMany({ where: { active: true }, orderBy: { name: "asc" } });
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {games.map((g) => (
        <Link key={g.id} href={`/games/${g.slug}`} className="rounded-lg border border-neutral-800 p-4 hover:bg-neutral-900">
          <div className="h-24 w-full bg-neutral-800 rounded mb-3" />
          <div className="font-medium">{g.name}</div>
        </Link>
      ))}
    </div>
  );
}
