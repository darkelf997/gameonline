"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const payload = {
      email: String(form.get("email")),
      username: String(form.get("username")),
      password: String(form.get("password")),
      referralCode: (form.get("referralCode") as string) || undefined,
      displayName: (form.get("displayName") as string) || undefined,
    };
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });
    if (res.redirected) {
      window.location.href = res.url;
      return;
    }
    const data = await res.json().catch(() => ({}));
    setError(data?.error ?? "Gagal daftar");
    setLoading(false);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col justify-center p-6">
      <h1 className="mb-6 text-center text-2xl font-semibold text-zinc-100">Daftar</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full rounded-md bg-zinc-900 p-3 text-zinc-100 placeholder-zinc-500 outline-none ring-1 ring-zinc-800 focus:ring-zinc-600"
          required
        />
        <input
          name="username"
          placeholder="Username"
          className="w-full rounded-md bg-zinc-900 p-3 text-zinc-100 placeholder-zinc-500 outline-none ring-1 ring-zinc-800 focus:ring-zinc-600"
          required
        />
        <input
          name="displayName"
          placeholder="Nama Tampilan (opsional)"
          className="w-full rounded-md bg-zinc-900 p-3 text-zinc-100 placeholder-zinc-500 outline-none ring-1 ring-zinc-800 focus:ring-zinc-600"
        />
        <input
          type="password"
          name="password"
          placeholder="Kata sandi"
          className="w-full rounded-md bg-zinc-900 p-3 text-zinc-100 placeholder-zinc-500 outline-none ring-1 ring-zinc-800 focus:ring-zinc-600"
          required
        />
        <input
          name="referralCode"
          placeholder="Kode Referal (opsional)"
          className="w-full rounded-md bg-zinc-900 p-3 text-zinc-100 placeholder-zinc-500 outline-none ring-1 ring-zinc-800 focus:ring-zinc-600"
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-zinc-100 py-2.5 font-medium text-zinc-900 hover:bg-white disabled:opacity-60"
        >
          {loading ? "Memproses..." : "Daftar"}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-zinc-400">
        Sudah punya akun? <a className="text-zinc-100 underline" href="/\(auth\)/login">Masuk</a>
      </p>
    </div>
  );
}
