import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl p-6">
      <section className="rounded-2xl border border-zinc-900 bg-zinc-950 p-8">
        <h1 className="text-3xl font-semibold">Top Up Game Online</h1>
        <p className="mt-2 text-zinc-400">
          Mobile Legends, Free Fire, Genshin Impact, PUBG, CODM, Minecraft, Valorant, Roblox.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/games/mobile-legends" className="rounded-md bg-zinc-100 px-3 py-1.5 text-zinc-900">Mobile Legends</Link>
          <Link href="/games/free-fire" className="rounded-md bg-zinc-100 px-3 py-1.5 text-zinc-900">Free Fire</Link>
          <Link href="/games/genshin-impact" className="rounded-md bg-zinc-100 px-3 py-1.5 text-zinc-900">Genshin Impact</Link>
          <Link href="/games/pubg" className="rounded-md bg-zinc-100 px-3 py-1.5 text-zinc-900">PUBG</Link>
          <Link href="/games/codm" className="rounded-md bg-zinc-100 px-3 py-1.5 text-zinc-900">COD Mobile</Link>
          <Link href="/games/minecraft" className="rounded-md bg-zinc-100 px-3 py-1.5 text-zinc-900">Minecraft</Link>
          <Link href="/games/valorant" className="rounded-md bg-zinc-100 px-3 py-1.5 text-zinc-900">Valorant</Link>
          <Link href="/games/roblox" className="rounded-md bg-zinc-100 px-3 py-1.5 text-zinc-900">Roblox</Link>
        </div>
      </section>

      <section className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6">
          <h2 className="mb-2 text-xl font-semibold">Pembayaran</h2>
          <p className="text-zinc-400">GoPay, Dana, OVO, dan WhatsApp {process.env.NEXT_PUBLIC_PAYMENT_PHONE ?? "(+62...)"}</p>
        </div>
        <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6">
          <h2 className="mb-2 text-xl font-semibold">Membership</h2>
          <p className="text-zinc-400">Member, VIP, Sultan — mingguan, bulanan, tahunan.</p>
        </div>
      </section>
    </div>
  );
}
