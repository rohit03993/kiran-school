import type { Metadata } from "next";
import { AccountsPanel } from "@/components/admin/AccountsPanel";

export const metadata: Metadata = { title: "Accounts", robots: { index: false, follow: false } };

export default function AccountsPage() {
  return (
    <div>
      <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-maroon">Accounts</h1>
      <p className="mx-auto mt-2 max-w-3xl text-ink/70">Change the password you sign in with, or add another person.</p>
      <div className="mt-6">
        <AccountsPanel />
      </div>
    </div>
  );
}
