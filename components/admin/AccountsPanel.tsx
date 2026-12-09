"use client";

import { FormEvent, useEffect, useState } from "react";

type Account = { id: number; email: string };

const field = "mt-2 w-full rounded-2xl border border-black/10 px-4 py-3 text-sm font-normal";

export function AccountsPanel() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loadError, setLoadError] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordNote, setPasswordNote] = useState("");
  const [passwordBusy, setPasswordBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountNote, setAccountNote] = useState("");
  const [accountBusy, setAccountBusy] = useState(false);

  async function load() {
    const response = await fetch("/api/admin/accounts", { cache: "no-store" });
    const payload = (await response.json().catch(() => null)) as { accounts?: Account[]; error?: string } | null;
    if (!response.ok) {
      setLoadError(payload?.error || "Could not open the accounts.");
      return;
    }
    setLoadError("");
    setAccounts(payload?.accounts ?? []);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load();
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function changePassword(event: FormEvent) {
    event.preventDefault();
    setPasswordNote("");
    if (newPassword !== confirmPassword) {
      setPasswordNote("Type the new password twice, the same way.");
      return;
    }
    setPasswordBusy(true);
    const response = await fetch("/api/admin/password", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    setPasswordBusy(false);
    if (!response.ok) {
      setPasswordNote(payload?.error || "Could not change the password.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordNote("Saved. Use the new password the next time you sign in.");
  }

  async function addAccount(event: FormEvent) {
    event.preventDefault();
    setAccountNote("");
    setAccountBusy(true);
    const response = await fetch("/api/admin/accounts", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    setAccountBusy(false);
    if (!response.ok) {
      setAccountNote(payload?.error || "Could not add the account.");
      return;
    }
    setEmail("");
    setPassword("");
    setAccountNote("Saved. That person can sign in with this email and password.");
    await load();
  }

  async function removeAccount(account: Account) {
    if (!window.confirm(`Remove ${account.email}? That person cannot sign in after this.`)) return;
    setAccountNote("");
    const response = await fetch(`/api/admin/accounts/${account.id}`, { method: "DELETE" });
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    if (!response.ok) {
      setAccountNote(payload?.error || "Could not remove the account.");
      return;
    }
    await load();
  }

  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      <form onSubmit={changePassword} className="rounded-[28px] bg-white p-5 shadow-card sm:p-8">
        <h2 className="text-xl font-bold text-maroon">Change the password</h2>
        <p className="mt-2 text-sm leading-6 text-ink/70">Type the password you use now, then the new one. Use at least 8 characters.</p>
        <label className="mt-5 block text-sm font-semibold">
          Current password
          <input className={field} type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          New password
          <input className={field} type="password" autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          New password again
          <input className={field} type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
        </label>
        {passwordNote ? <p className="mt-4 text-sm font-medium text-maroon">{passwordNote}</p> : null}
        <button type="submit" disabled={passwordBusy} className="mt-5 rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-maroon">
          {passwordBusy ? "Saving…" : "Save password"}
        </button>
      </form>

      <section className="rounded-[28px] bg-white p-5 shadow-card sm:p-8">
        <h2 className="text-xl font-bold text-maroon">People who can sign in</h2>
        <p className="mt-2 text-sm leading-6 text-ink/70">Each person uses an email and a password. The last account cannot be removed.</p>
        {loadError ? <p className="mt-4 text-sm font-medium text-maroon">{loadError}</p> : null}
        <ul className="mt-4 divide-y divide-black/5">
          {accounts.map((account) => (
            <li key={account.id} className="flex items-center justify-between gap-3 py-3">
              <span className="text-sm font-semibold text-ink">{account.email}</span>
              <button type="button" className="text-sm font-semibold text-maroon underline" onClick={() => removeAccount(account)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={addAccount} className="mt-4 border-t border-black/5 pt-4">
          <h3 className="text-sm font-semibold text-maroon">Add a person</h3>
          <label className="mt-4 block text-sm font-semibold">
            Email
            <input className={field} type="email" autoComplete="off" value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Password
            <input className={field} type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          {accountNote ? <p className="mt-4 text-sm font-medium text-maroon">{accountNote}</p> : null}
          <button type="submit" disabled={accountBusy} className="mt-5 rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-maroon">
            {accountBusy ? "Saving…" : "Add account"}
          </button>
        </form>
      </section>
    </div>
  );
}
