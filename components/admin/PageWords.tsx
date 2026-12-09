"use client";

import { useState } from "react";
import { TextEditor } from "./TextEditor";

type PageItem = {
  slug: string;
  kicker: string;
  title: string;
  text: string;
  paragraphs: string[];
};

export function PageWords({ items, index }: { items: PageItem[]; index: number }) {
  const page = items[index];
  const [kicker, setKicker] = useState(page.kicker);
  const [title, setTitle] = useState(page.title);
  const [text, setText] = useState(page.text);
  const [paragraphs, setParagraphs] = useState((page.paragraphs ?? []).join("\n\n"));
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    setStatus("");
    const nextItems = items.map((item, itemIndex) =>
      itemIndex === index
        ? {
            ...item,
            kicker,
            title,
            text,
            paragraphs: /<(strong|a |br)\b/i.test(paragraphs)
              ? [paragraphs]
              : paragraphs
                  .split(/\n\s*\n/)
                  .map((paragraph) => paragraph.trim())
                  .filter(Boolean),
          }
        : item,
    );
    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key: "pages", value: { items: nextItems } }),
    });
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    setSaving(false);
    setStatus(response.ok ? "Saved." : payload?.error || "Could not save.");
  }

  return (
    <form
      className="rounded-[28px] bg-white p-5 shadow-card sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <label className="block">
        <span className="text-sm font-semibold text-ink">Small label</span>
        <input className="mt-2 w-full rounded-2xl border border-black/10 px-4 py-3 text-sm" value={kicker} onChange={(event) => setKicker(event.target.value)} />
      </label>
      <label className="mt-5 block">
        <span className="text-sm font-semibold text-ink">Heading</span>
        <input className="mt-2 w-full rounded-2xl border border-black/10 px-4 py-3 text-sm" value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      <div className="mt-5">
        <span className="text-sm font-semibold text-ink">First sentence</span>
        <TextEditor value={text} onChange={setText} />
      </div>
      <div className="mt-5">
        <span className="text-sm font-semibold text-ink">The rest of the page</span>
        <TextEditor value={paragraphs} onChange={setParagraphs} />
      </div>
      {page.slug === "gallery" ? (
        <p className="mt-5 text-sm text-ink/70">
          The pictures on this page are changed under{" "}
          <a className="font-semibold text-maroon underline" href="/admin/gallery">
            Photos
          </a>
          .
        </p>
      ) : null}
      {page.slug === "achievements" ? (
        <p className="mt-5 text-sm text-ink/70">
          The student cards are changed under{" "}
          <a className="font-semibold text-maroon underline" href="/admin/toppers">
            Toppers
          </a>
          .
        </p>
      ) : null}
      <div className="sticky bottom-4 mt-8 flex flex-wrap items-center gap-4 rounded-full border border-black/10 bg-white px-3 py-3 shadow-card">
        <button type="submit" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-maroon" disabled={saving}>
          {saving ? "Saving…" : "Save"}
        </button>
        <p className="text-sm text-ink/70">{status === "Saved." ? "Saved. Refresh the website to see the words." : status}</p>
      </div>
    </form>
  );
}
