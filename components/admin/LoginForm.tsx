"use client";

import { FormEvent, useState } from "react";
import { Logo } from "@/components/ui";

export function LoginForm({ logo = "/logo.png" }: { logo?: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    setBusy(false);
    if (!response.ok) {
      setError(payload?.error || "Could not sign in.");
      return;
    }
    window.location.href = "/admin";
  }

  return (
    <main className="grid min-h-screen bg-[#F4EEF6] lg:grid-cols-[1.1fr_0.9fr]">
      <section className="hidden bg-[#2A041F] px-12 py-16 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <Logo src={logo} className="h-16 w-16 rounded-full object-cover ring-2 ring-[#E5BD65]" />
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5BD65]">Saujiyans Group</p>
          <h1 className="mt-3 max-w-md text-4xl font-bold tracking-tight">Office Admin</h1>
          <p className="mt-4 max-w-md text-base leading-7 text-white/70">Change school photos, page words, and parent leads from one desk.</p>
        </div>
        <p className="text-sm text-white/45">This page is only for the office.</p>
      </section>
      <div className="grid place-items-center px-5 py-10">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-[28px] bg-white p-8 shadow-card ring-1 ring-black/5">
        <Logo src={logo} />
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-maroon">Admin sign in</h1>
        <p className="mt-2 text-sm text-ink/70">Edit the site section by section. This page is not part of the public menu.</p>
        <label className="mt-6 block text-sm font-semibold">
          Email
          <input
            type="email"
            autoComplete="username"
            className="mt-2 w-full rounded-2xl border border-black/10 px-4 py-3 font-normal"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          Password
          <input
            type="password"
            autoComplete="current-password"
            className="mt-2 w-full rounded-2xl border border-black/10 px-4 py-3 font-normal"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {error ? <p className="mt-4 text-sm font-medium text-maroon">{error}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="mt-6 rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-maroon"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
      </div>
    </main>
  );
}
