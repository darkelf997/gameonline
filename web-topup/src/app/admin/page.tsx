import { prisma } from "@/lib/db";
import { validateRequest } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const { user } = await validateRequest();
  if (!user || (user as any).role !== "ADMIN") redirect("/");

  const [games, users] = await Promise.all([
    prisma.game.findMany({ orderBy: { name: "asc" } }),
    prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
  ]);

  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <section className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6">
          <h2 className="mb-3 text-lg font-semibold">Games</h2>
          <ul className="space-y-2 text-zinc-300">
            {games.map((g) => (
              <li key={g.id} className="flex items-center justify-between">
                <span>{g.name}</span>
                <a href={`/admin/games/${g.id}`} className="text-sm text-zinc-400 underline">Edit</a>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6">
          <h2 className="mb-3 text-lg font-semibold">Pengguna terbaru</h2>
          <ul className="space-y-2 text-zinc-300">
            {users.map((u) => (
              <li key={u.id} className="flex items-center justify-between">
                <span>@{u.username}</span>
                <form action={`/api/admin/users/${u.id}/perk`} method="post" className="contents">
                  <select name="perk" className="rounded-md bg-zinc-900 p-1 text-sm ring-1 ring-zinc-800">
                    <option>MEMBER</option>
                    <option>VIP</option>
                    <option>SULTAN</option>
                  </select>
                  <button className="ml-2 rounded-md border border-zinc-800 px-2 py-1 text-sm">Set</button>
                </form>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
