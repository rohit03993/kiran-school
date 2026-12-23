"use client";

import { useState } from "react";
import type { Field } from "@/lib/admin-sections";
import { plainText } from "@/lib/rich-text";
import { TextEditor } from "./TextEditor";

type Value = Record<string, unknown>;

function itemTitle(item: Value, fallback: string, index: number) {
  const named = item?.name || item?.title || item?.value || item?.label || item?.alt;
  const title = typeof named === "string" ? plainText(named).replace(/\s+/g, " ").trim() : "";
  return title || `${fallback} ${index + 1}`;
}

function blankItem(fields: Field[]): Value {
  const item: Value = {};
  for (const field of fields) {
    if (field.type === "list" || field.type === "lines") item[field.name] = [];
    else if (field.type === "select") item[field.name] = field.options[0];
    else item[field.name] = "";
  }
  return item;
}

function setAt(source: unknown, path: (string | number)[], next: unknown): unknown {
  if (path.length === 0) return next;
  const [head, ...rest] = path;
  if (Array.isArray(source)) {
    return source.map((item, index) => (index === head ? setAt(item, rest, next) : item));
  }
  const record = (source && typeof source === "object" ? source : {}) as Value;
  return { ...record, [String(head)]: setAt(record[String(head)], rest, next) };
}

function itemPhoto(item: Value, fields: Field[]) {
  for (const field of fields) {
    if (field.type !== "image") continue;
    const src = item?.[field.name];
    if (typeof src === "string" && src.trim()) return src;
  }
  return "";
}

function ItemList({
  field,
  value,
  path,
  onChange,
}: {
  field: Extract<Field, { type: "list" }>;
  value: unknown;
  path: (string | number)[];
  onChange: (path: (string | number)[], next: unknown) => void;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = Array.isArray(value) ? (value as Value[]) : [];
  const photos = field.fields.filter((child) => child.type === "image");
  const details = field.fields.filter((child) => child.type !== "image");

  return (
    <div className="rounded-[28px] bg-[#F3EEF5] p-3 sm:p-4">
      <div className="flex flex-col gap-3 px-1 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-lg font-bold text-maroon">{field.label}</p>
          <p className="mt-1 text-sm text-ink/60">{items.length} on this list. Open one at a time.</p>
          {field.hint ? <p className="mt-1 max-w-xl text-sm leading-6 text-ink/70">{field.hint}</p> : null}
        </div>
        <button
          type="button"
          className="shrink-0 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-maroon"
          onClick={() => {
            const next = blankItem(field.fields);
            if (field.itemLabel === "School" && typeof next.slug === "string") next.slug = `new-school-${items.length + 1}`;
            onChange(path, [...items, next]);
            setOpenIndex(items.length);
          }}
        >
          Add {field.itemLabel.toLowerCase()}
        </button>
      </div>
      <div className="mt-4 space-y-3">
        {items.length === 0 ? (
          <p className="rounded-2xl bg-white px-4 py-6 text-sm text-ink/60">Nothing here yet. Press Add {field.itemLabel.toLowerCase()}.</p>
        ) : null}
        {items.map((item, index) => {
          const open = openIndex === index;
          const photo = itemPhoto(item, photos);
          const title = itemTitle(item, field.itemLabel, index);
          return (
            <div key={index} className="overflow-hidden rounded-[24px] bg-white shadow-card">
              <button
                type="button"
                className="flex w-full items-center gap-3 px-3 py-3 text-left"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} alt="" className="h-14 w-20 shrink-0 rounded-xl object-cover" />
                ) : (
                  <span className="grid h-14 w-20 shrink-0 place-items-center rounded-xl bg-mist text-xs text-ink/40">
                    {photos.length ? "No photo" : index + 1}
                  </span>
                )}
                <span className="min-w-0 flex-1 font-bold text-maroon">{title}</span>
                <span className="shrink-0 rounded-full bg-[#FFF6DE] px-3 py-1.5 text-sm font-semibold text-maroon">
                  {open ? "Close" : "Open"}
                </span>
              </button>
              {open ? (
                <div className="border-t border-black/5">
                  {photos.map((child) => (
                    <FieldControl
                      key={child.name}
                      field={child}
                      value={item?.[child.name]}
                      path={[...path, index, child.name]}
                      onChange={onChange}
                      prominent
                    />
                  ))}
                  <div className="grid gap-4 p-4">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        className="rounded-full px-3 py-1.5 text-sm font-semibold text-maroon ring-1 ring-maroon/20"
                        onClick={() => {
                          if (!window.confirm(`Remove “${title}”? It is removed from the site after you press Save.`)) return;
                          onChange(
                            path,
                            items.filter((_, itemIndex) => itemIndex !== index),
                          );
                          setOpenIndex(null);
                        }}
                      >
                        Remove
                      </button>
                    </div>
                    {details.map((child) => (
                      <FieldControl
                        key={child.name}
                        field={child}
                        value={item?.[child.name]}
                        path={[...path, index, child.name]}
                        onChange={onChange}
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FieldControl({
  field,
  value,
  path,
  onChange,
  prominent = false,
}: {
  field: Field;
  value: unknown;
  path: (string | number)[];
  onChange: (path: (string | number)[], next: unknown) => void;
  prominent?: boolean;
}) {
  const label = <span className="text-sm font-semibold text-ink">{field.label}</span>;

  if (field.type === "lines") {
    const lines = Array.isArray(value) ? value.map(String) : [];
    return (
      <label className="block">
        {label}
        {field.hint ? <span className="mt-1 block text-xs text-ink/55">{field.hint}</span> : null}
        <textarea
          className="mt-2 min-h-28 w-full rounded-2xl border border-black/10 px-4 py-3 text-sm"
          value={lines.join("\n")}
          onChange={(event) => onChange(path, event.target.value.split("\n"))}
        />
      </label>
    );
  }

  if (field.type === "select") {
    const names: Record<string, string> = { maroon: "Plum", gold: "Gold", photo: "Photo" };
    return (
      <label className="block">
        {label}
        {"hint" in field && field.hint ? <span className="mt-1 block text-xs leading-5 text-ink/55">{field.hint}</span> : null}
        <select
          className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm"
          value={String(value ?? field.options[0])}
          onChange={(event) => onChange(path, event.target.value)}
        >
          {field.options.map((option) => (
            <option key={option} value={option}>
              {field.optionLabels?.[option] || names[option] || option}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (field.type === "image") {
    return (
      <ImageField
        label={field.label}
        hint={field.hint}
        value={String(value ?? "")}
        prominent={prominent}
        keepOriginal={Boolean(field.keep)}
        onChange={(next) => onChange(path, next)}
      />
    );
  }

  if (field.type === "video") {
    return <VideoField label={field.label} hint={field.hint} value={String(value ?? "")} onChange={(next) => onChange(path, next)} />;
  }

  if (field.type === "list") {
    return <ItemList field={field} value={value} path={path} onChange={onChange} />;
  }

  const long = field.type === "textarea";
  if (long) {
    return (
      <div>
        {label}
        {"hint" in field && field.hint ? <span className="mt-1 block text-xs leading-5 text-ink/55">{field.hint}</span> : null}
        <TextEditor value={String(value ?? "")} onChange={(next) => onChange(path, next)} />
      </div>
    );
  }
  return (
    <label className="block">
      {label}
      {"hint" in field && field.hint ? <span className="mt-1 block text-xs leading-5 text-ink/55">{field.hint}</span> : null}
      <input
        className="mt-2 w-full rounded-2xl border border-black/10 px-4 py-3 text-sm"
        value={String(value ?? "")}
        onChange={(event) => onChange(path, event.target.value)}
      />
    </label>
  );
}

const largestPhoto = 12 * 1024 * 1024;
const longestSide = 1600;

function checkedOriginal(file: File) {
  const kind = file.type || "";
  if (kind === "image/heic" || kind === "image/heif" || /\.heic$/i.test(file.name)) {
    throw new Error("This is an iPhone HEIC photo. Save it as a JPG, then upload that JPG.");
  }
  if (!["image/jpeg", "image/png", "image/webp"].includes(kind)) {
    throw new Error("Use a JPG, PNG, or WebP image.");
  }
  if (file.size > largestPhoto) {
    throw new Error("Choose a photo under 12 MB. A 1 GB photo cannot be saved.");
  }
  return file;
}

function preparePhoto(file: File) {
  const kind = file.type || "";
  if (kind === "image/heic" || kind === "image/heif" || /\.heic$/i.test(file.name)) {
    return Promise.reject(new Error("This is an iPhone HEIC photo. Save it as a JPG, then upload that JPG."));
  }
  if (!["image/jpeg", "image/png", "image/webp"].includes(kind)) {
    return Promise.reject(new Error("Use a JPG, PNG, or WebP image."));
  }
  if (file.size > largestPhoto) {
    return Promise.reject(new Error("Choose a photo under 12 MB. A 1 GB photo cannot be saved."));
  }

  return new Promise<File>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, longestSide / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(url);
        reject(new Error("Could not prepare this photo."));
        return;
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          if (!blob) {
            reject(new Error("Could not prepare this photo."));
            return;
          }
          resolve(new File([blob], "photo.jpg", { type: "image/jpeg" }));
        },
        "image/jpeg",
        0.82,
      );
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read this photo."));
    };
    image.src = url;
  });
}

export function ImageField({
  label,
  hint,
  value,
  onChange,
  prominent = false,
  keepOriginal = false,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (next: string) => void;
  prominent?: boolean;
  keepOriginal?: boolean;
}) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState("");

  async function upload(file: File) {
    setBusy(true);
    setError("");
    const local = URL.createObjectURL(file);
    setPreview(local);
    try {
      const ready = keepOriginal ? checkedOriginal(file) : await preparePhoto(file);
      const body = new FormData();
      body.set("file", ready);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const payload = (await response.json().catch(() => null)) as { url?: string; error?: string } | null;
      if (!response.ok || !payload?.url) {
        setPreview("");
        setError(payload?.error || "Upload failed.");
        return;
      }
      const check = await fetch(payload.url, { method: "GET", cache: "no-store" });
      if (!check.ok) {
        setError("The photo was sent, but the website could not open it. Press Save, then upload it once more.");
        return;
      }
      setPreview("");
      onChange(payload.url);
    } catch (reason) {
      setPreview("");
      setError(reason instanceof Error ? reason.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  const shown = preview || value;

  const picker = (
    <label className={`inline-flex cursor-pointer rounded-full px-4 py-2 text-sm font-semibold ${prominent ? "bg-gold text-maroon shadow-card" : "bg-maroon text-white"}`}>
      {busy ? "Uploading…" : shown ? (keepOriginal ? "Change image" : "Change photo") : keepOriginal ? "Upload image" : "Upload photo"}
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) upload(file);
        }}
      />
    </label>
  );

  if (prominent) {
    return (
      <div>
        <div className="relative bg-maroon">
          {shown ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={shown}
              alt=""
              className="h-56 w-full object-cover sm:h-64"
              onError={() => setError("This photo is not opening. Upload it again, then press Save.")}
            />
          ) : (
            <div className="grid h-56 place-items-center text-sm text-white/80 sm:h-64">No photo yet</div>
          )}
          <div className="absolute right-3 top-3">{picker}</div>
        </div>
        <div className="px-4 pt-3">
          <p className="text-sm font-semibold text-ink">{label}</p>
          {hint ? <p className="mt-1 text-xs leading-5 text-ink/55">{hint}</p> : null}
          {error ? <p className="mt-2 text-sm font-medium text-maroon">{error}</p> : null}
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm font-semibold text-ink">{label}</p>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
        {shown ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={shown}
            alt=""
            className={keepOriginal ? "h-28 w-28 rounded-full object-cover ring-2 ring-[#E5BD65]" : "h-36 w-full max-w-xs rounded-2xl object-cover ring-1 ring-black/10"}
            onError={() => setError("This photo is not opening. Upload it again, then press Save.")}
          />
        ) : (
          <div className="grid h-36 w-full max-w-xs place-items-center rounded-2xl bg-mist text-sm text-ink/50">No photo yet</div>
        )}
        {picker}
      </div>
      {hint ? <p className="mt-2 text-xs leading-5 text-ink/55">{hint}</p> : null}
      <p className="mt-2 text-xs text-ink/60">
        {keepOriginal
          ? "Use a JPG, PNG, or WebP under 12 MB. The picture is saved as you upload it."
          : "Use a JPG, PNG, or WebP under 12 MB. A very large photo is made smaller before it is saved."}
      </p>
      {error ? <p className="mt-2 text-sm font-medium text-maroon">{error}</p> : null}
    </div>
  );
}

function VideoField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (next: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(file: File) {
    setBusy(true);
    setError("");
    try {
      if (!["video/mp4", "video/webm"].includes(file.type)) {
        throw new Error("Use an MP4 or WebM video.");
      }
      if (file.size > 40 * 1024 * 1024) {
        throw new Error("Keep the video under 40 MB.");
      }
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const payload = (await response.json().catch(() => null)) as { url?: string; error?: string } | null;
      if (!response.ok || !payload?.url) {
        throw new Error(payload?.error || "Upload failed.");
      }
      onChange(payload.url);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <p className="text-sm font-semibold text-ink">{label}</p>
      {value ? (
        <video className="mt-2 w-full max-w-xl rounded-2xl bg-black" src={value} controls playsInline />
      ) : (
        <div className="mt-2 grid h-36 w-full max-w-xl place-items-center rounded-2xl bg-mist text-sm text-ink/50">No video yet</div>
      )}
      <label className="mt-3 inline-flex cursor-pointer rounded-full bg-maroon px-4 py-2 text-sm font-semibold text-white">
        {busy ? "Uploading…" : value ? "Change video" : "Upload video"}
        <input
          type="file"
          accept="video/mp4,video/webm,.mp4,.webm"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (file) upload(file);
          }}
        />
      </label>
      {hint ? <p className="mt-2 text-xs leading-5 text-ink/55">{hint}</p> : null}
      <p className="mt-2 text-xs text-ink/60">Use an MP4 or WebM under 40 MB.</p>
      {error ? <p className="mt-2 text-sm font-medium text-maroon">{error}</p> : null}
    </div>
  );
}

export function SectionForm({
  sectionKey,
  fields,
  initial,
  viewHref,
}: {
  sectionKey: string;
  fields: Field[];
  initial: Value;
  viewHref: string;
}) {
  const [value, setValue] = useState<Value>(initial);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  function onChange(path: (string | number)[], next: unknown) {
    setValue((current) => setAt(current, path, next) as Value);
    setStatus("");
  }

  async function save() {
    setSaving(true);
    setStatus("");
    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key: sectionKey, value }),
    });
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    setSaving(false);
    setStatus(response.ok ? "Saved." : payload?.error || "Could not save.");
  }

  function SaveBar() {
    return (
    <div className="flex flex-wrap items-center gap-4 rounded-full border border-black/10 bg-white px-3 py-3 shadow-card">
      <button type="submit" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-maroon" disabled={saving}>
        {saving ? "Saving…" : "Save"}
      </button>
      {status === "Saved." ? (
        <p className="text-sm font-medium text-maroon">
          Saved.{" "}
          <a className="underline" href={viewHref} target="_blank" rel="noreferrer">
            Open this part of the website
          </a>{" "}
          and refresh the page.
        </p>
      ) : status ? (
        <p className="text-sm font-medium text-maroon">{status}</p>
      ) : (
        <p className="text-sm text-ink/60">Nothing is public until you press Save.</p>
      )}
    </div>
    );
  }

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <SaveBar />
      {fields.map((field) => (
        <FieldControl key={field.name} field={field} value={value[field.name]} path={[field.name]} onChange={onChange} />
      ))}
      <SaveBar />
    </form>
  );
}
