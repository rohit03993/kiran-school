import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  const { site } = await getSite();
  return <LoginForm logo={site.settings.logo || "/logo.png"} />;
}
