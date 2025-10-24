export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function GameDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = await prisma.game.findUnique({ where: { slug }, include: { items: { where: { active: true }, orderBy: { basePrice: "asc" } }, servers: true } });
  if (!game) return notFound();

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4">
        <h1 className="text-2xl font-semibold">{game.name}</h1>
        <form action={`/api/checkout`} method="POST" className="space-y-4">
          <input type="hidden" name="gameId" value={game.id} />
          <div>
            <label className="block text-sm text-neutral-300 mb-1">{game.playerIdLabel}</label>
            <input name="playerId" required className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2" placeholder={game.playerIdLabel} />
          </div>
          {game.requiresServer && (
            <div>
              <label className="block text-sm text-neutral-300 mb-1">{game.serverLabel}</label>
              <select name="serverId" className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2">
                <option value="">Pilih Server</option>
                {game.servers.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label className="block text-sm text-neutral-300 mb-2">Pilih Paket</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {game.items.map((it) => (
                <label key={it.id} className="border border-neutral-800 rounded p-3 flex items-center gap-2 bg-neutral-900">
                  <input type="radio" name="itemId" value={it.id} required />
                  <div>
                    <div className="text-sm font-medium">{it.name}</div>
                    <div className="text-xs text-neutral-400">Rp {it.priceToday.toLocaleString("id-ID")}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <button name="method" value="WHATSAPP" className="bg-emerald-600 hover:bg-emerald-500 text-white rounded px-4 py-2">Bayar via WhatsApp</button>
            <button name="method" value="GOPAY" className="bg-sky-600 hover:bg-sky-500 text-white rounded px-4 py-2">Bayar via GoPay</button>
            <button name="method" value="DANA" className="bg-blue-600 hover:bg-blue-500 text-white rounded px-4 py-2">Bayar via DANA</button>
            <button name="method" value="OVO" className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded px-4 py-2">Bayar via OVO</button>
          </div>
        </form>
      </div>
      <aside className="space-y-3">
        <div className="border border-neutral-800 rounded p-4">
          <div className="font-medium mb-2">Info Pembayaran</div>
          <div className="text-sm text-neutral-300">Pembayaran otomatis via e-wallet ke nomor +6283871282794. Untuk WhatsApp, Anda akan diarahkan chat otomatis.</div>
        </div>
        <Link href="/games" className="text-sm text-neutral-400 hover:text-neutral-200">← Kembali ke daftar game</Link>
      </aside>
    </div>
  );
}
