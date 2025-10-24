import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { hashPassword, setSessionUser } from "@/lib/auth";

async function register(formData: FormData) {
  "use server";
  const email = String(formData.get("email") || "").toLowerCase();
  const password = String(formData.get("password") || "");
  if (!email || !password) return;
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return;
  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({ data: { email, passwordHash, role: "USER" } });
  await setSessionUser(user.id);
  redirect("/");
}

export default function RegisterPage() {
  return (
    <form action={register} className="max-w-sm mx-auto border border-neutral-800 rounded p-4 space-y-3">
      <h1 className="text-xl font-semibold">Daftar</h1>
      <input name="email" type="email" required placeholder="Email" className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2" />
      <input name="password" type="password" required placeholder="Password" className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2" />
      <button className="w-full bg-white/10 hover:bg-white/15 text-white rounded px-4 py-2">Buat Akun</button>
    </form>
  );
}
