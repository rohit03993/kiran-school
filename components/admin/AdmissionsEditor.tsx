"use client";

import { useState } from "react";
import { readAdmission, savedPhones, type AdmissionPhone } from "@/lib/admission-band";
import { ImageField } from "./SectionForm";
import { TextEditor } from "./TextEditor";

type Join = {
  title?: string;
  lead?: string;
  body?: string;
  image?: string;
  phones?: unknown;
  formTitle?: string;
  formText?: string;
};

const input = "mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-ink";

export function AdmissionsEditor({ initial }: { initial: Join }) {
  const parsed = readAdmission(String(initial.body || ""));
  const stored = savedPhones(initial.phones);
  const [title, setTitle] = useState(String(initial.title || ""));
  const [lead, setLead] = useState(String(initial.lead || ""));
  const [body, setBody] = useState(stored.length ? String(initial.body || "") : parsed.prose);
  const [phones, setPhones] = useState<AdmissionPhone[]>(stored.length ? stored : parsed.lines);
  const [formTitle, setFormTitle] = useState(String(initial.formTitle || "Apply for a class"));
  const [formText, setFormText] = useState(String(initial.formText || "Choose the class and the school, then send the form."));
  const [image, setImage] = useState(String(initial.image || ""));
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  function updatePhone(index: number, key: keyof AdmissionPhone, next: string) {
    setPhones((current) => current.map((row, rowIndex) => (rowIndex === index ? { ...row, [key]: next } : row)));
    setStatus("");
  }

  async function save() {
    setSaving(true);
    setStatus("");
    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        key: "join",
        value: {
          ...initial,
          title,
          lead,
          body,
          image,
          phones: phones.filter((row) => row.label.trim() || row.number.trim()),
          formTitle,
          formText,
        },
      }),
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
            <a className="underline" href="/#admissions" target="_blank" rel="noreferrer">
              Open the admissions band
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
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section className="rounded-[28px] bg-[#30002F] p-5 text-white sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5BD65]">Left side of the band</p>
          <label className="mt-5 block">
            <span className="text-sm font-semibold text-[#E5BD65]">Heading</span>
            <span className="mt-1 block text-xs leading-5 text-white/60">The gold line, such as Admissions for 2027–28.</span>
            <input className={input} value={title} onChange={(event) => { setTitle(event.target.value); setStatus(""); }} />
          </label>
          <label className="mt-5 block">
            <span className="text-sm font-semibold text-[#E5BD65]">Line under the heading</span>
            <span className="mt-1 block text-xs leading-5 text-white/60">The short line under the gold bar. Leave it empty if you do not want one.</span>
            <input className={input} value={lead} onChange={(event) => { setLead(event.target.value); setStatus(""); }} />
          </label>
          <div className="mt-5">
            <p className="text-sm font-semibold text-[#E5BD65]">Paragraph</p>
            <p className="mt-1 text-xs leading-5 text-white/60">The words under that line. Do not type the phone numbers here.</p>
            <TextEditor value={body} onChange={(next) => { setBody(next); setStatus(""); }} />
          </div>
          <div className="mt-5">
            <p className="text-sm font-semibold text-[#E5BD65]">Phone buttons</p>
            <p className="mt-1 text-xs leading-5 text-white/60">Each row is one button on the website. The desk name is gold. The number is beside it.</p>
            <div className="mt-3 grid gap-3">
              {phones.map((row, index) => (
                <div key={index} className="rounded-2xl bg-white/10 p-3">
                  <label className="block">
                    <span className="text-xs font-semibold text-white/70">Desk name</span>
                    <input className={input} value={row.label} placeholder="CBSE – Mainpuri Campus Admission Helpline" onChange={(event) => updatePhone(index, "label", event.target.value)} />
                  </label>
                  <label className="mt-3 block">
                    <span className="text-xs font-semibold text-white/70">Phone number</span>
                    <input className={input} value={row.number} placeholder="+91 94584 73347" onChange={(event) => updatePhone(index, "number", event.target.value)} />
                  </label>
                  <button
                    type="button"
                    className="mt-3 text-sm font-semibold text-[#E5BD65] underline"
                    onClick={() => {
                      setPhones((current) => current.filter((_, rowIndex) => rowIndex !== index));
                      setStatus("");
                    }}
                  >
                    Remove this number
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="mt-3 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-maroon"
              onClick={() => {
                setPhones((current) => [...current, { label: "", number: "" }]);
                setStatus("");
              }}
            >
              Add phone
            </button>
          </div>
        </section>

        <section className="rounded-[28px] bg-[#FFF5E3] p-5 text-[#30002F] sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6418]">Right side, the apply form</p>
          <label className="mt-5 block">
            <span className="text-sm font-semibold">Form heading</span>
            <span className="mt-1 block text-xs leading-5 text-[#30002F]/60">The line “Apply for a class”.</span>
            <input className={input} value={formTitle} onChange={(event) => { setFormTitle(event.target.value); setStatus(""); }} />
          </label>
          <label className="mt-5 block">
            <span className="text-sm font-semibold">Line under the form heading</span>
            <input className={input} value={formText} onChange={(event) => { setFormText(event.target.value); setStatus(""); }} />
          </label>
          <div className="mt-5 rounded-2xl bg-white/80 p-4">
            <p className="text-sm font-semibold">What the parent fills</p>
            <p className="mt-1 text-xs leading-5 text-[#30002F]/65">These questions stay in this order. A parent chooses one type, then the matching boxes appear.</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-semibold">
              <span className="rounded-2xl bg-maroon px-3 py-3 text-center text-white">Admissions</span>
              <span className="rounded-2xl bg-white px-3 py-3 text-center text-maroon ring-1 ring-black/10">Campus visit</span>
              <span className="rounded-2xl bg-white px-3 py-3 text-center text-maroon ring-1 ring-black/10">Careers</span>
              <span className="rounded-2xl bg-white px-3 py-3 text-center text-maroon ring-1 ring-black/10">General</span>
            </div>
            <ul className="mt-4 grid gap-2 text-sm leading-6">
              <li>Admissions asks for the student, the parent, the mobile number, the class, the city, and the school.</li>
              <li>Campus visit asks for a name, a mobile number, the school, and the day.</li>
              <li>Careers asks for a name, a mobile number, an email, the post, and the school.</li>
              <li>General asks for a name, a mobile number, an email, and the question.</li>
            </ul>
            <p className="mt-4 text-sm leading-6">
              The school list is the school names. Change a name under{" "}
              <a className="font-semibold text-maroon underline" href="/admin/home?part=schools">
                Schools
              </a>
              , press Save there, and it appears in “Which school?”.
            </p>
          </div>
        </section>
      </div>
      <ImageField label="Background photo" hint="The photograph behind the purple band." value={image} onChange={(next) => { setImage(next); setStatus(""); }} />
      <SaveBar />
    </form>
  );
}
