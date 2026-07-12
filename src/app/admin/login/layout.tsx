import { requireAdmin } from "@/lib/admin-auth";
import { redirect } from "next/navigation";

export default async function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ok = await requireAdmin();
  if (ok) {
    redirect("/admin");
  }
  return <>{children}</>;
}
