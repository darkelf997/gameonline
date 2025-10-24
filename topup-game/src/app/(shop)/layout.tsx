import type { ReactNode } from "react";
import Link from "next/link";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { getCurrentUser } from "@/lib/auth";

export default async function ShopLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="min-h-screen bg-neutral-950 text-neutral-100">
        <header className="border-b border-neutral-800">
          <div className="container mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="font-semibold">TopUp Store</Link>
            <nav className="flex items-center gap-4 text-sm text-neutral-300">
              <Link href="/games">Games</Link>
              <Link href="/pulsa">Pulsa</Link>
              <Link href="/dashboard">Dashboard</Link>
              {user ? (
                <form action="/auth/logout" method="POST">
                  <button className="hover:text-white">Logout</button>
                </form>
              ) : (
                <>
                  <Link href="/auth/login">Login</Link>
                  <Link href="/auth/register">Daftar</Link>
                </>
              )}
            </nav>
          </div>
        </header>
        <main className="container mx-auto px-4 py-6">
          {children}
        </main>
        <Toaster richColors position="top-right" />
      </div>
    </ThemeProvider>
  );
}
