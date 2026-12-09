"use client";

import { useState } from "react";

type MenuItem = { label: string; href: string; links?: { label: string; href: string }[] };

export function AddMenuButton({ menu }: { menu: { items: MenuItem[] } & Record<string, unknown> }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function add() {
    setSaving(true);
    setError("");
    const next = { ...menu, items: [...menu.items, { label: "New menu", href: "/", links: [] }] };
    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key: "menu", value: next }),
    });
    if (!response.ok) {
      setSaving(false);
      setError("Could not add the menu. Try again.");
      return;
    }
    window.location.href = `/admin/menu?part=purple&item=${menu.items.length}`;
  }

  return (
    <div className="mt-4">
      <button type="button" className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-maroon" onClick={add} disabled={saving}>
        {saving ? "Adding…" : "Add a menu"}
      </button>
      {error ? <p className="mt-2 text-sm font-medium text-maroon">{error}</p> : null}
    </div>
  );
}
