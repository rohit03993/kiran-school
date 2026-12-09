"use client";

import { useMemo, useState } from "react";
import { leadTone, leadWhen, readLead } from "@/lib/lead-view";

type Item = { id: number; name: string; email: string; type: string; message: string; createdAt: string };

const filters = ["All", "Admissions", "Campus visit", "Careers", "General"];

export function EnquiryList({ initial }: { initial: Item[] }) {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "All" && item.type !== filter) return false;
      if (!needle) return true;
      return [item.name, item.email, item.type, item.message].join(" ").toLowerCase().includes(needle);
    });
  }, [filter, items, query]);

  async function remove(id: number) {
    const response = await fetch("/api/admin/enquiries", {
      method: "DELETE",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (response.ok) setItems((current) => current.filter((item) => item.id !== id));
  }

  return (
    <div className="mt-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => {
            const count = item === "All" ? items.length : items.filter((lead) => lead.type === item).length;
            const on = filter === item;
            return (
              <button
                key={item}
                type="button"
                className={`rounded-full px-3 py-1.5 text-sm font-semibold ${on ? "bg-maroon text-white" : "bg-white text-maroon ring-1 ring-black/10"}`}
                onClick={() => setFilter(item)}
              >
                {item} {count}
              </button>
            );
          })}
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name, school, or phone"
          className="h-11 w-full rounded-full border border-black/10 bg-white px-4 text-sm sm:max-w-xs"
        />
      </div>

      {shown.length === 0 ? (
        <p className="mt-6 rounded-[28px] bg-white p-8 text-ink/70 shadow-card">
          {items.length === 0 ? "No leads yet. When a parent sends the form, it appears here." : "No lead matches this search."}
        </p>
      ) : (
        <div className="mt-6 grid gap-4">
          {shown.map((item) => {
            const lead = readLead(item.message);
            return (
              <article key={item.id} className="rounded-[28px] bg-white p-5 shadow-card sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${leadTone(item.type)}`}>{item.type}</span>
                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-maroon">{item.name}</h2>
                    <p className="mt-1 text-sm text-ink/55">{leadWhen(item.createdAt)}</p>
                  </div>
                  <button
                    type="button"
                    className="rounded-full px-3 py-1.5 text-sm font-semibold text-maroon ring-1 ring-maroon/20"
                    onClick={() => {
                      if (!window.confirm(`Delete the lead from ${item.name}?`)) return;
                      remove(item.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
                {item.email ? <p className="mt-3 text-sm text-ink/70">{item.email}</p> : null}
                {lead.fields.length > 0 ? (
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    {lead.fields.map((field) => (
                      <div key={`${field.label}-${field.value}`} className="rounded-2xl bg-mist px-4 py-3">
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-maroon/70">{field.label}</dt>
                        <dd className="mt-1 text-sm font-semibold text-ink">
                          {/phone|mobile/i.test(field.label) ? (
                            <a className="underline" href={`tel:${field.value.replace(/[^\d+]/g, "")}`}>
                              {field.value}
                            </a>
                          ) : (
                            field.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {lead.notes.length > 0 ? <p className="mt-4 whitespace-pre-line text-sm leading-6 text-ink/80">{lead.notes.join("\n")}</p> : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
