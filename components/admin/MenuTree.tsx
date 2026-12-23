"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type MenuLink = { label: string; href: string };
type MenuItem = MenuLink & { links?: MenuLink[] };
type TopLink = MenuLink & { icon: string };

type MenuValue = {
  top: TopLink[];
  items: MenuItem[];
  photos: { src: string; alt: string }[];
  figures: { value: string; label: string; kind?: string }[];
  footer: MenuLink[];
  footerSchools: MenuLink[];
};

type Choice = { href: string; label: string };

function wordsHref(href: string, back: string) {
  let target = "";
  if (href.startsWith("/info/")) {
    const slug = href.slice("/info/".length).split(/[?#]/)[0];
    target = slug ? `/admin/pages/${slug}` : "";
  } else if (href === "/schools") target = "/admin/schools";
  else if (href.startsWith("/schools/")) {
    const slug = href.slice("/schools/".length).split(/[?#]/)[0];
    target = slug ? `/admin/schools?school=${encodeURIComponent(slug)}` : "/admin/schools";
  }
  else if (href === "/contact") target = "/admin/contact";
  else if (href === "/careers") target = "/admin/jobs";
  else if (href === "/leadership") target = "/admin/home?part=leaders";
  else if (href === "/insights") target = "/admin/home?part=news";
  if (!target) return "";
  const join = target.includes("?") ? "&" : "?";
  return `${target}${join}back=${encodeURIComponent(back)}`;
}

function withUsedLinks(base: Choice[], menu: MenuValue) {
  const seen = new Set<string>();
  const list: Choice[] = [];
  function add(href: string, label: string) {
    if (!href || seen.has(href)) return;
    seen.add(href);
    list.push({ href, label });
  }
  base.forEach((choice) => add(choice.href, choice.label));
  function walk(link: MenuLink) {
    add(link.href, link.label);
  }
  menu.items.forEach((item) => {
    walk(item);
    item.links?.forEach(walk);
  });
  menu.top.forEach(walk);
  return list;
}

function PageRow({
  link,
  choices,
  back,
  onChange,
  onRemove,
}: {
  link: MenuLink;
  choices: Choice[];
  back: string;
  onChange: (next: MenuLink) => void;
  onRemove: () => void;
}) {
  const words = wordsHref(link.href, back);
  const editHref = words;
  const known = choices.some((choice) => choice.href === link.href);

  return (
    <li className="grid items-center gap-2 border-t border-black/5 px-3 py-2 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto_auto]">
      <input
        aria-label="Name shown in the menu"
        className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm font-semibold text-maroon"
        value={link.label}
        onChange={(event) => onChange({ ...link, label: event.target.value })}
      />
      <select
        aria-label="Page it opens"
        className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
        value={known ? link.href : ""}
        onChange={(event) => {
          if (event.target.value) onChange({ ...link, href: event.target.value });
        }}
      >
        {known ? null : <option value="">{link.label}</option>}
        {choices.map((choice) => (
          <option key={choice.href} value={choice.href}>
            {choice.label}
          </option>
        ))}
      </select>
      {editHref ? (
        <Link href={editHref} className="rounded-full bg-maroon px-3 py-2 text-center text-sm font-semibold text-white">
          Edit page
        </Link>
      ) : (
        <span />
      )}
      <button type="button" aria-label={`Remove ${link.label}`} className="px-2 text-lg leading-none text-ink/35 hover:text-maroon" onClick={onRemove}>
        ×
      </button>
    </li>
  );
}

export function MenuTree({
  initial,
  choices,
  start,
  focus,
}: {
  initial: MenuValue;
  choices: Choice[];
  start: number;
  focus?: "gold" | "item";
}) {
  const [menu, setMenu] = useState<MenuValue>(initial);
  const [open, setOpen] = useState(start >= 0 && start < initial.items.length ? start : 0);
  const [gold, setGold] = useState(focus === "gold" || start === -1);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const item = menu.items[open];
  const options = useMemo(() => withUsedLinks(choices, menu), [choices, menu]);

  function patchItem(next: MenuItem) {
    setMenu((current) => ({ ...current, items: current.items.map((entry, index) => (index === open ? next : entry)) }));
    setStatus("");
  }

  async function save() {
    setSaving(true);
    setStatus("");
    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key: "menu", value: menu }),
    });
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    setSaving(false);
    setStatus(response.ok ? "Saved." : payload?.error || "Could not save.");
  }

  const tabClass = (active: boolean) =>
    active
      ? "rounded-full bg-maroon px-3 py-1.5 text-sm font-semibold text-white"
      : "rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-maroon ring-1 ring-black/10 hover:bg-[#FFF6DE]";
  const back = gold ? "/admin/menu?part=gold" : `/admin/menu?part=purple&item=${open}`;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      {focus ? null : (
        <div className="mb-3 flex flex-wrap gap-2">
          {menu.items.map((entry, index) => (
            <button
              key={`${entry.label}-${index}`}
              type="button"
              className={tabClass(!gold && open === index)}
              onClick={() => {
                setOpen(index);
                setGold(false);
              }}
            >
              {entry.label || "New menu"}
            </button>
          ))}
          <button type="button" className={tabClass(gold)} onClick={() => setGold(true)}>
            Gold links
          </button>
          <button
            type="button"
            className="rounded-full px-3 py-1.5 text-sm font-semibold text-maroon"
            onClick={() => {
              setMenu((current) => ({ ...current, items: [...current.items, { label: "New menu", href: "/", links: [] }] }));
              setOpen(menu.items.length);
              setGold(false);
            }}
          >
            + Menu
          </button>
        </div>
      )}

      <section className="overflow-hidden rounded-2xl bg-white shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/5 px-4 py-3">
          {gold ? (
            <div>
              <h2 className="text-lg font-bold text-maroon">Gold links</h2>
              <p className="text-sm text-ink/55">The row under the school name.</p>
            </div>
          ) : item ? (
            <label className="block">
              <span className="text-xs font-semibold text-ink/50">Menu name</span>
              <input
                className="mt-1 block w-56 rounded-lg border border-black/10 px-3 py-2 text-sm font-semibold text-maroon"
                value={item.label}
                onChange={(event) => patchItem({ ...item, label: event.target.value })}
              />
            </label>
          ) : null}
          <div className="flex items-center gap-3">
            {status ? <p className="text-sm font-medium text-maroon">{status}</p> : null}
            <button type="submit" className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-maroon" disabled={saving}>
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>

        <div className="hidden grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto_auto] gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink/40 sm:grid">
          <span>Name in the menu</span>
          <span>Opens</span>
          <span>Words</span>
          <span />
        </div>

        <ul>
          {gold
            ? menu.top.map((link, index) => (
                <PageRow
                  key={`${link.href}-${index}`}
                  link={link}
                  choices={options}
                  back={back}
                  onChange={(next) =>
                    setMenu((current) => ({
                      ...current,
                      top: current.top.map((entry, entryIndex) => (entryIndex === index ? { ...entry, ...next } : entry)),
                    }))
                  }
                  onRemove={() => {
                    if (!window.confirm(`Remove “${link.label}”? Press Save after that.`)) return;
                    setMenu((current) => ({ ...current, top: current.top.filter((_, entryIndex) => entryIndex !== index) }));
                  }}
                />
              ))
            : item
              ? (item.links ?? []).map((link, linkIndex) => (
                  <PageRow
                    key={`${link.href}-${linkIndex}`}
                    link={link}
                    choices={options}
                    back={back}
                    onChange={(next) => {
                      const links = [...(item.links ?? [])];
                      links[linkIndex] = next;
                      patchItem({ ...item, links });
                    }}
                    onRemove={() => {
                      if (!window.confirm(`Remove “${link.label}”? Press Save after that.`)) return;
                      patchItem({ ...item, links: (item.links ?? []).filter((_, entryIndex) => entryIndex !== linkIndex) });
                    }}
                  />
                ))
              : null}
          {!gold && item && (item.links ?? []).length === 0 ? <li className="px-4 py-6 text-sm text-ink/55">No pages under this menu yet.</li> : null}
        </ul>

        {!gold && item ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/5 px-4 py-3">
            <button
              type="button"
              className="text-sm font-semibold text-maroon"
              onClick={() => patchItem({ ...item, links: [...(item.links ?? []), { label: "New page", href: "/info/legacy" }] })}
            >
              + Add a page
            </button>
            <button
              type="button"
              className="text-sm text-ink/45"
              onClick={() => {
                if (!window.confirm(`Remove the “${item.label}” menu? Press Save after that.`)) return;
                setMenu((current) => ({ ...current, items: current.items.filter((_, index) => index !== open) }));
                setOpen(0);
              }}
            >
              Remove this menu
            </button>
          </div>
        ) : null}
      </section>
    </form>
  );
}
