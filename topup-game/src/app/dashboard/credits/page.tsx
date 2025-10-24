export const dynamic = "force-dynamic";

export default async function CreditsAdminPage() {
  const users: Array<{ id: string; email: string }> = [];
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Add Credits</h1>
      <form action="/dashboard/credits/add" method="POST" className="border border-neutral-800 rounded p-4 grid sm:grid-cols-4 gap-3 items-center">
        <select name="userId" className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2">
          {users.map((u) => (
            <option key={u.id} value={u.id}>{u.email}</option>
          ))}
        </select>
        <input type="number" name="amount" placeholder="Amount" className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2" />
        <input type="text" name="note" placeholder="Note" className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2" />
        <button className="bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2">Add</button>
      </form>
    </div>
  );
}
