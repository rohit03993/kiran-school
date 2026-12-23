"use client";

import { useState } from "react";
import type { School } from "@/lib/data";
import { ImageField } from "./SectionForm";
import { SaveBar } from "./SaveBar";
import { TextEditor } from "./TextEditor";

type SchoolsValue = {
  title: string;
  text: string;
  pageKicker: string;
  pageTitle: string;
  pageText: string;
  items: School[];
};

const input = "mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-ink";

function blankSchool(count: number): School {
  return {
    slug: `new-school-${count + 1}`,
    name: "New school",
    board: "",
    city: "",
    state: "Uttar Pradesh",
    grades: "",
    students: "",
    blurb: "",
    image: "",
    imageAlt: "",
    facilities: [],
    logo: "",
    address: "",
    phone: "",
    email: "",
    website: "",
    principalName: "",
    principalPhoto: "",
    principalMessage: "",
    achievements: "",
    activities: "",
  };
}

export function SchoolEditor({ initial, index }: { initial: SchoolsValue; index: number }) {
  const school = initial.items[index];
  const [draft, setDraft] = useState<School>(school);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  function setField<K extends keyof School>(key: K, value: School[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setStatus("");
  }

  async function save() {
    setSaving(true);
    setStatus("");
    const next = {
      ...initial,
      items: initial.items.map((item, itemIndex) => (itemIndex === index ? draft : item)),
    };
    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key: "schools", value: next }),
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
      <SaveBar saving={saving} status={status} viewHref={`/schools/${draft.slug}`} />
      <section className="overflow-hidden rounded-[28px] bg-white shadow-card">
        <div className="border-b border-black/5 px-5 py-4">
          <h2 className="text-lg font-bold text-maroon">Photos</h2>
          <p className="mt-1 text-sm text-ink/60">Press Change photo, choose a JPG or PNG, then press Save.</p>
        </div>
        <div className="grid gap-6 p-5">
          <ImageField
            label="School building photo"
            hint="This is the large picture on the school page and the home page card."
            value={draft.image || ""}
            prominent
            onChange={(next) => setField("image", next)}
          />
          <ImageField
            label="School logo"
            hint="Shown on the home page and on the school page."
            value={draft.logo || ""}
            keepOriginal
            onChange={(next) => setField("logo", next)}
          />
          <label className="block">
            <span className="text-sm font-semibold text-ink">What is in the building photo</span>
            <input className={input} value={draft.imageAlt || ""} onChange={(event) => setField("imageAlt", event.target.value)} />
          </label>
        </div>
      </section>

      <section className="rounded-[28px] bg-white p-5 shadow-card sm:p-6">
        <h2 className="text-lg font-bold text-maroon">School words</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className="text-sm font-semibold text-ink">School name</span>
            <input className={input} value={draft.name} onChange={(event) => setField("name", event.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-ink">Board</span>
            <input className={input} value={draft.board} onChange={(event) => setField("board", event.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-ink">City</span>
            <input className={input} value={draft.city} onChange={(event) => setField("city", event.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-ink">State</span>
            <input className={input} value={draft.state} onChange={(event) => setField("state", event.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-ink">Classes</span>
            <input className={input} value={draft.grades} onChange={(event) => setField("grades", event.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-ink">Students</span>
            <input className={input} value={draft.students} onChange={(event) => setField("students", event.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-ink">Web address</span>
            <span className="mt-1 block text-xs text-ink/55">Leave this as it is for a school already on the site.</span>
            <input className={input} value={draft.slug} onChange={(event) => setField("slug", event.target.value)} />
          </label>
        </div>
        <div className="mt-4">
          <span className="text-sm font-semibold text-ink">Description on the school page</span>
          <TextEditor value={draft.blurb} onChange={(next) => setField("blurb", next)} />
        </div>
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-ink">School address</span>
          <input className={input} value={draft.address || ""} onChange={(event) => setField("address", event.target.value)} />
        </label>
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-ink">School phone</span>
          <input className={input} value={draft.phone || ""} onChange={(event) => setField("phone", event.target.value)} />
        </label>
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-ink">School email</span>
          <input className={input} value={draft.email || ""} onChange={(event) => setField("email", event.target.value)} />
        </label>
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-ink">School website</span>
          <span className="mt-1 block text-xs text-ink/55">A page on this site starts with /. A separate website starts with https://.</span>
          <input className={input} value={draft.website || ""} onChange={(event) => setField("website", event.target.value)} />
        </label>
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-ink">Facilities</span>
          <span className="mt-1 block text-xs text-ink/55">One facility on each line, such as Library.</span>
          <textarea
            className="mt-2 min-h-28 w-full rounded-2xl border border-black/10 px-4 py-3 text-sm"
            value={(draft.facilities || []).join("\n")}
            onChange={(event) => setField("facilities", event.target.value.split("\n"))}
          />
        </label>
      </section>

      <section className="rounded-[28px] bg-white p-5 shadow-card sm:p-6">
        <h2 className="text-lg font-bold text-maroon">Principal</h2>
        <div className="mt-5">
          <ImageField
            label="Principal photograph"
            value={draft.principalPhoto || ""}
            onChange={(next) => setField("principalPhoto", next)}
          />
        </div>
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-ink">Principal name</span>
          <input className={input} value={draft.principalName || ""} onChange={(event) => setField("principalName", event.target.value)} />
        </label>
        <div className="mt-4">
          <span className="text-sm font-semibold text-ink">Principal message</span>
          <TextEditor value={draft.principalMessage || ""} onChange={(next) => setField("principalMessage", next)} />
        </div>
        <div className="mt-4">
          <span className="text-sm font-semibold text-ink">Achievements and results</span>
          <TextEditor value={draft.achievements || ""} onChange={(next) => setField("achievements", next)} />
        </div>
        <div className="mt-4">
          <span className="text-sm font-semibold text-ink">Activities and awards</span>
          <TextEditor value={draft.activities || ""} onChange={(next) => setField("activities", next)} />
        </div>
      </section>

      <SaveBar saving={saving} status={status} viewHref={`/schools/${draft.slug}`} />
    </form>
  );
}

export function AddSchoolButton({ initial }: { initial: SchoolsValue }) {
  const [busy, setBusy] = useState(false);

  async function add() {
    setBusy(true);
    const school = blankSchool(initial.items.length);
    const next = { ...initial, items: [...initial.items, school] };
    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key: "schools", value: next }),
    });
    if (!response.ok) {
      setBusy(false);
      window.alert("Could not add the school. Try again.");
      return;
    }
    window.location.href = `/admin/schools?school=${encodeURIComponent(school.slug)}`;
  }

  return (
    <button type="button" className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-maroon" disabled={busy} onClick={add}>
      {busy ? "Adding…" : "Add a school"}
    </button>
  );
}
