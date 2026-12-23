"use client";

import { useState } from "react";
import { ImageField } from "./SectionForm";
import { SaveBar } from "./SaveBar";
import { TextEditor } from "./TextEditor";

type PagePhoto = { src: string; alt: string };

type PageItem = {
  slug: string;
  kicker: string;
  title: string;
  text: string;
  paragraphs: string[];
  photos?: PagePhoto[];
};

export function PageWords({ items, index }: { items: PageItem[]; index: number }) {
  const page = items[index];
  const [kicker, setKicker] = useState(page.kicker);
  const [title, setTitle] = useState(page.title);
  const [text, setText] = useState(page.text);
  const [paragraphs, setParagraphs] = useState((page.paragraphs ?? []).join("\n\n"));
  const [photos, setPhotos] = useState<PagePhoto[]>(page.photos ?? []);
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
            photos,
            paragraphs: /<[a-z]/i.test(paragraphs)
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
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <SaveBar saving={saving} status={status} viewHref={`/info/${page.slug}`} />
      {page.slug !== "gallery" ? (
        <section className="overflow-hidden rounded-[28px] bg-white shadow-card">
          <div className="border-b border-black/5 px-5 py-4">
            <h2 className="text-lg font-bold text-maroon">Photos</h2>
            <p className="mt-1 text-sm text-ink/60">The first photo is the large picture at the top of the page. Press Change photo, then press Save.</p>
          </div>
          <div className="space-y-4 p-5">
            {photos.map((photo, photoIndex) => (
              <div key={`${photo.src}-${photoIndex}`} className="overflow-hidden rounded-2xl bg-mist">
                <ImageField
                  label={photoIndex === 0 ? "Top photo" : `Photo ${photoIndex + 1}`}
                  value={photo.src}
                  prominent
                  onChange={(src) => setPhotos((current) => current.map((item, index) => (index === photoIndex ? { ...item, src } : item)))}
                />
                <div className="p-4">
                  <label className="block">
                    <span className="text-sm font-semibold text-ink">What is in the photo</span>
                    <input
                      className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm"
                      value={photo.alt}
                      onChange={(event) =>
                        setPhotos((current) => current.map((item, index) => (index === photoIndex ? { ...item, alt: event.target.value } : item)))
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="mt-3 text-sm font-semibold text-maroon underline"
                    onClick={() => setPhotos((current) => current.filter((_, index) => index !== photoIndex))}
                  >
                    Remove this photo
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-maroon"
              onClick={() => setPhotos((current) => [...current, { src: "", alt: "" }])}
            >
              Add photo
            </button>
          </div>
        </section>
      ) : (
        <p className="rounded-[28px] bg-white p-5 text-sm text-ink/70 shadow-card">
          The pictures on this page are changed under{" "}
          <a className="font-semibold text-maroon underline" href="/admin/gallery">
            Photos
          </a>
          .
        </p>
      )}

      <section className="rounded-[28px] bg-white p-5 shadow-card sm:p-8">
        <h2 className="text-lg font-bold text-maroon">Words</h2>
        <label className="mt-5 block">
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
        {page.slug === "achievements" ? (
          <p className="mt-5 text-sm text-ink/70">
            The student cards are changed under{" "}
            <a className="font-semibold text-maroon underline" href="/admin/home?part=toppers">
              Toppers
            </a>
            .
          </p>
        ) : null}
      </section>

      <SaveBar saving={saving} status={status} viewHref={`/info/${page.slug}`} />
    </form>
  );
}
