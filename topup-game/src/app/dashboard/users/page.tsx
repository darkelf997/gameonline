export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";

export default async function UsersAdminPage() {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Kelola Users</h1>
      <div className="grid gap-3">
        {users.map((u) => (
          <form key={u.id} action={`/dashboard/users/${u.id}/update`} method="POST" className="border border-neutral-800 rounded p-4 grid sm:grid-cols-5 gap-3 items-center">
            <div className="sm:col-span-2">
              <div className="font-medium">{u.email}</div>
              <div className="text-sm text-neutral-400">Role: {u.role} · Credits: {u.credits}</div>
            </div>
            <select name="role" defaultValue={u.role} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2">
              <option value="USER">User</option>
              <option value="VIP">VIP</option>
              <option value="RESELLER">Reseller</option>
              <option value="ADMIN">Admin</option>
            </select>
            <input type="number" name="credits" defaultValue={u.credits} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2" />
            <button className="bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2">Simpan</button>
          </form>
        ))}
        {users.length === 0 && <div className="text-neutral-500">Belum ada user</div>}
      </div>
    </div>
  );
}
