import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function GuardedLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "ADMIN" && user.role !== "RESELLER")) {
    redirect("/auth/login");
  }
  return <>{children}</>;
}
