import { requireAdmin } from "@/lib/admin-auth";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ok = await requireAdmin();
  if (!ok) {
    redirect("/admin/login");
  }
  return <AdminShell>{children}</AdminShell>;
}
