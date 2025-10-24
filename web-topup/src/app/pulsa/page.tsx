import { prisma } from "@/lib/db";

export default async function PulsaPage() {
  const ops = await prisma.operator.findMany({ where: { active: true }, orderBy: { name: "asc" } });
  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-semibold">Pulsa Semua Operator</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {ops.map((o) => (
          <div key={o.id} className="rounded-xl border border-zinc-900 bg-zinc-950 p-5">
            <div className="text-lg font-medium">{o.name}</div>
            <form action="/checkout" className="mt-3 space-y-2">
              <input type="hidden" name="gameId" value={o.id} />
              <input type="hidden" name="itemId" value={o.id} />
              <input name="gameUserId" placeholder="Nomor HP" className="w-full rounded-md bg-zinc-900 p-3 outline-none ring-1 ring-zinc-800 focus:ring-zinc-600" required />
              <button className="w-full rounded-md bg-zinc-100 px-3 py-2 text-zinc-900">Isi Pulsa</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
