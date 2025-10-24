export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";

export default async function PulsaPage() {
  const operators = await prisma.operator.findMany({ where: { active: true }, include: { products: { where: { active: true }, orderBy: { nominal: "asc" } } } });
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Pulsa Semua Operator</h1>
      <div className="grid gap-6">
        {operators.map((op) => (
          <div key={op.id} className="border border-neutral-800 rounded p-4">
            <div className="font-medium mb-2">{op.name}</div>
            <form action="/api/pulsa/checkout" method="POST" className="space-y-3">
              <input type="hidden" name="operatorId" value={op.id} />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {op.products.map((p) => (
                  <label key={p.id} className="border border-neutral-800 rounded p-3 flex items-center gap-2 bg-neutral-900">
                    <input type="radio" name="productId" value={p.id} required />
                    <div>
                      <div className="text-sm font-medium">Rp {p.nominal.toLocaleString("id-ID")}</div>
                      <div className="text-xs text-neutral-400">Harga: Rp {p.price.toLocaleString("id-ID")}</div>
                    </div>
                  </label>
                ))}
              </div>
              <div>
                <label className="block text-sm text-neutral-300 mb-1">Nomor HP</label>
                <input name="phone" required className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2" placeholder="08xxxxxxxxxx" />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <button name="method" value="WHATSAPP" className="bg-emerald-600 hover:bg-emerald-500 text-white rounded px-4 py-2">Bayar via WhatsApp</button>
                <button name="method" value="GOPAY" className="bg-sky-600 hover:bg-sky-500 text-white rounded px-4 py-2">Bayar via GoPay</button>
              </div>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
