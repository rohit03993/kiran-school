import { headers } from "next/headers";
import { AdminShell } from "@/components/admin/AdminShell";
import { getPrisma } from "@/lib/prisma";
import { getSite } from "@/lib/site";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = (await headers()).get("x-pathname") ?? "";
  if (path.startsWith("/admin/login")) return children;
  const { site, dbReady } = await getSite();
  let leads = 0;
  if (dbReady) {
    try {
      leads = await getPrisma().enquiry.count();
    } catch {
      leads = 0;
    }
  }
  return (
    <AdminShell dbReady={dbReady} pathname={path} leads={leads} logo={site.settings.logo || "/logo.png"}>
      {children}
    </AdminShell>
  );
}
