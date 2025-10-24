import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold">Top Up Game Online</h1>
        <p className="text-neutral-300">MLBB, Free Fire, Genshin, PUBG, CODM, Minecraft, Valorant, Roblox</p>
      </div>
      <div className="flex justify-center gap-3">
        <Link href="/games" className="bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2">Mulai Belanja</Link>
        <Link href="/pulsa" className="bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2">Pulsa</Link>
      </div>
    </div>
  );
}
