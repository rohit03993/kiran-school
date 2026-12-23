"use client";

import { FormEvent, useState, type ReactNode } from "react";
import { enquiryTypes } from "@/lib/data";
import { defaultSite } from "@/lib/defaults";

const classes = ["Nursery", "LKG", "UKG", ...Array.from({ length: 12 }, (_, index) => `Class ${index + 1}`)];

export type FormLabels = typeof defaultSite.form;

function digits(value: string) {
  return value.replace(/\D/g, "");
}

export function EnquiryForm({
  tone = "panel",
  id = "enquiry",
  emailTo,
  initialType = "",
  schools = [],
  labels = defaultSite.form,
}: {
  tone?: "panel" | "plain";
  id?: string;
  emailTo: string;
  initialType?: string;
  schools?: string[];
  labels?: FormLabels;
}) {
  const words = { ...defaultSite.form, ...labels };
  const [type, setType] = useState(initialType);
  const [studentName, setStudentName] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [className, setClassName] = useState("");
  const [city, setCity] = useState("");
  const [school, setSchool] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  function choose(next: string) {
    setType(next);
    setError("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const person = name.trim();
    const phone = mobile.trim();
    if (!type) {
      setError("Choose what this enquiry is about.");
      return;
    }
    if (digits(phone).length < 10) {
      setError("Enter a mobile number with at least 10 digits.");
      return;
    }
    const lines: string[] = [];
    if (type === "Admissions") {
      if (!studentName.trim() || !person || !className || !city.trim() || !school) {
        setError("Add the student, the parent, the class, the city, and the school.");
        return;
      }
      lines.push(`Student: ${studentName.trim()}`, `Parent: ${person}`, `Mobile: ${phone}`, `Class: ${className}`, `City: ${city.trim()}`, `School: ${school}`);
    } else if (type === "Campus visit") {
      if (!person || !school || !visitDate) {
        setError("Add your name, the school, and the day you would like to visit.");
        return;
      }
      lines.push(`Name: ${person}`, `Mobile: ${phone}`, `School: ${school}`, `Preferred day: ${visitDate}`);
    } else if (type === "Careers") {
      if (!person || !role.trim() || !school || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError("Add your name, email, the post you want, and the school.");
        return;
      }
      lines.push(`Name: ${person}`, `Mobile: ${phone}`, `Email: ${email.trim()}`, `Post: ${role.trim()}`, `School: ${school}`);
    } else {
      if (!person || !message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError("Add your name, email, and your question.");
        return;
      }
      lines.push(`Name: ${person}`, `Mobile: ${phone}`, `Email: ${email.trim()}`);
    }
    if (message.trim()) lines.push("", message.trim());
    const note = lines.join("\n");
    setError("");
    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: person, email: email.trim(), type, message: note }),
    });
    if (!response.ok) {
      setError("The form could not be sent. Please try again.");
      return;
    }
    setSent(note);
  }

  if (sent) {
    const mailto = `mailto:${emailTo}?subject=${encodeURIComponent(`${type} enquiry`)}&body=${encodeURIComponent(sent)}`;
    return (
      <div className="rounded-3xl bg-white p-6 text-ink" id={id}>
        <h3 className="text-xl font-semibold">{words.receivedTitle}</h3>
        <p className="mt-2 text-sm leading-6 text-ink/75">{words.receivedText}</p>
        <a href={mailto} className="mt-5 inline-flex rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-maroon">
          {words.emailButton}
        </a>
      </div>
    );
  }

  const label = tone === "panel" ? "text-white" : "text-ink";
  const field = "mt-1 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-ink outline-none";
  const askSchool = type === "Admissions" || type === "Campus visit" || type === "Careers";

  return (
    <form id={id} onSubmit={onSubmit} className="grid scroll-mt-32 gap-4" noValidate>
      <fieldset>
        <legend className={`text-sm font-semibold ${label}`}>{words.about}</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {enquiryTypes.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={type === item}
              className={`rounded-2xl px-3 py-3 text-sm font-semibold ${type === item ? "bg-maroon text-white" : "bg-white text-maroon ring-1 ring-black/10"}`}
              onClick={() => choose(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      {type === "Admissions" ? (
        <>
          <Field label={words.studentName} className={label}>
            <input className={field} value={studentName} autoComplete="name" onChange={(event) => setStudentName(event.target.value)} />
          </Field>
          <Field label={words.parentName} className={label}>
            <input className={field} value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label={words.parentMobile} className={label}>
            <input className={field} value={mobile} inputMode="tel" autoComplete="tel" placeholder="+91" onChange={(event) => setMobile(event.target.value)} />
          </Field>
          <Field label={words.className} className={label}>
            <select className={field} value={className} onChange={(event) => setClassName(event.target.value)}>
              <option value="">{words.chooseClass}</option>
              {classes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>
          <Field label={words.city} className={label}>
            <input className={field} value={city} autoComplete="address-level2" onChange={(event) => setCity(event.target.value)} />
          </Field>
        </>
      ) : null}

      {type === "Campus visit" ? (
        <>
          <Field label={words.yourName} className={label}>
            <input className={field} value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label={words.mobile} className={label}>
            <input className={field} value={mobile} inputMode="tel" autoComplete="tel" placeholder="+91" onChange={(event) => setMobile(event.target.value)} />
          </Field>
          <Field label={words.visitDay} className={label}>
            <input className={field} type="date" value={visitDate} onChange={(event) => setVisitDate(event.target.value)} />
          </Field>
        </>
      ) : null}

      {type === "Careers" ? (
        <>
          <Field label={words.yourName} className={label}>
            <input className={field} value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label={words.mobile} className={label}>
            <input className={field} value={mobile} inputMode="tel" autoComplete="tel" placeholder="+91" onChange={(event) => setMobile(event.target.value)} />
          </Field>
          <Field label={words.email} className={label}>
            <input className={field} type="email" value={email} autoComplete="email" onChange={(event) => setEmail(event.target.value)} />
          </Field>
          <Field label={words.post} className={label}>
            <input className={field} value={role} placeholder="For example, mathematics teacher" onChange={(event) => setRole(event.target.value)} />
          </Field>
        </>
      ) : null}

      {type === "General" ? (
        <>
          <Field label={words.yourName} className={label}>
            <input className={field} value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label={words.mobile} className={label}>
            <input className={field} value={mobile} inputMode="tel" autoComplete="tel" placeholder="+91" onChange={(event) => setMobile(event.target.value)} />
          </Field>
          <Field label={words.email} className={label}>
            <input className={field} type="email" value={email} autoComplete="email" onChange={(event) => setEmail(event.target.value)} />
          </Field>
        </>
      ) : null}

      {askSchool ? (
        <Field label={words.school} className={label}>
          <select className={field} value={school} onChange={(event) => setSchool(event.target.value)}>
            <option value="">{words.chooseSchool}</option>
            {schools.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
      ) : null}

      {type ? (
        <Field label={type === "General" ? words.question : words.message} className={label}>
          <textarea className={`${field} min-h-28 resize-y`} value={message} onChange={(event) => setMessage(event.target.value)} />
        </Field>
      ) : null}

      {error ? (
        <p className={`text-sm font-medium ${tone === "panel" ? "text-gold" : "text-maroon"}`} role="alert">
          {error}
        </p>
      ) : null}
      {type ? (
        <button type="submit" className="justify-self-start rounded-full bg-gold px-7 py-3 text-sm font-semibold text-maroon">
          {words.submit}
        </button>
      ) : null}
    </form>
  );
}

function Field({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  return (
    <label className={`text-sm font-medium ${className}`}>
      {label}
      {children}
    </label>
  );
}
