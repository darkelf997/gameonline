export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = null as any;
  if (!user) {
    return <div className="text-neutral-400">Belum login. Fitur profil akan menampilkan ikon role dan membership.</div>;
  }
  const roleIcons: Record<string, string> = {
    ADMIN: "🛡️",
    RESELLER: "💼",
    VIP: "⭐",
    USER: "👤",
  };
  const roleIcon = roleIcons[user.role] ?? "👤";
  const membershipIcon: Record<string, string> = {
    MEMBER: "🎟️",
    VIP: "💎",
    SULTAN: "👑",
  };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Profil</h1>
      <div className="border border-neutral-800 rounded p-4">
        <div className="text-lg">{roleIcon} {user.email}</div>
        <div className="text-sm text-neutral-400">Role: {user.role} {user.membershipTier ? `· ${membershipIcon[user.membershipTier]} ${user.membershipTier}` : ""}</div>
        <div className="text-sm text-neutral-400">Credits: {user.credits}</div>
      </div>
    </div>
  );
}
