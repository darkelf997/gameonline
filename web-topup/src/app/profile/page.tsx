import { validateRequest } from "@/lib/auth";

const roleIcon: Record<string, string> = {
  ADMIN: "🛡️",
  USER: "👤",
  VIP: "💎",
  RESELLER: "💼",
};

const perkIcon: Record<string, string> = {
  MEMBER: "⭐",
  VIP: "💎",
  SULTAN: "👑",
};

type AppUser = {
  username: string;
  displayName: string;
  role: "ADMIN" | "USER" | "VIP" | "RESELLER";
  perks: "MEMBER" | "VIP" | "SULTAN";
  credits: number;
};

export default async function ProfilePage() {
  const { user } = await validateRequest();
  if (!user) {
    return (
      <div className="mx-auto max-w-2xl p-6">
        <p className="text-zinc-400">Silakan masuk untuk melihat profil.</p>
      </div>
    );
  }
  const u = user as unknown as AppUser;
  return (
    <div className="mx-auto max-w-2xl p-6">
      <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6">
        <h1 className="text-2xl font-semibold">Profil</h1>
        <div className="mt-4 space-y-2 text-zinc-300">
          <p>Nama: {u.displayName}</p>
          <p>Username: @{u.username}</p>
          <p>
            Role: <span className="font-medium">{roleIcon[u.role]} {u.role}</span>
          </p>
          <p>
            Perks: <span className="font-medium">{perkIcon[u.perks]} {u.perks}</span>
          </p>
          <p>Credits: Rp{(u.credits / 100).toLocaleString("id-ID")}</p>
        </div>
      </div>
    </div>
  );
}
