import { unstable_noStore as noStore } from "next/cache";
import { defaultSite, type SectionKey, type SiteContent } from "./defaults";

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function fillMissing(base: unknown, saved: unknown): unknown {
  if (saved === undefined) return base;
  if (Array.isArray(base) && Array.isArray(saved)) return saved;
  if (isRecord(base) && isRecord(saved)) {
    const next: Record<string, unknown> = { ...base };
    for (const [key, value] of Object.entries(saved)) {
      next[key] = key in base ? fillMissing(base[key], value) : value;
    }
    return next;
  }
  return saved;
}

function itemId(item: unknown, keys: string[]) {
  if (!isRecord(item)) return "";
  for (const key of keys) {
    const value = item[key];
    if (typeof value === "string" && value.trim()) return value.trim().toLowerCase();
  }
  return "";
}

function schoolMatch(row: unknown, fallback: unknown[]) {
  const id = itemId(row, ["slug"]);
  const bySlug = fallback.find((item) => itemId(item, ["slug"]) === id && id);
  if (bySlug) return bySlug;
  if (!isRecord(row)) return undefined;
  const text = `${row.slug ?? ""} ${row.name ?? ""} ${row.board ?? ""} ${row.city ?? ""}`.toLowerCase();
  if (/aavasiya|up-board|up board|state board/.test(text)) {
    return fallback.find((item) => /aavasiya|up board/.test(`${itemId(item, ["slug"])} ${isRecord(item) ? item.board : ""}`.toLowerCase()));
  }
  if (/agra/.test(text)) return fallback.find((item) => /agra/.test(itemId(item, ["slug", "city"])));
  if (/icse/.test(text)) return fallback.find((item) => /icse/.test(itemId(item, ["slug", "board"])));
  if (/cbse/.test(text) && /mainpuri/.test(text)) {
    return fallback.find((item) => itemId(item, ["slug"]) === "cbse-mainpuri");
  }
  return undefined;
}

function mergeNamedList(base: unknown, saved: unknown, keys: string[], keepMissing: boolean, schools = false) {
  const fallback = Array.isArray(base) ? base : [];
  const rows = Array.isArray(saved) ? saved : fallback;
  const used = new Set<string>();
  const merged = rows.map((row) => {
    const match = schools ? schoolMatch(row, fallback) : fallback.find((item) => itemId(item, keys) === itemId(row, keys) && itemId(row, keys));
    const id = itemId(match ?? row, keys);
    if (id) used.add(id);
    return match ? fillMissing(match, row) : row;
  });
  if (!keepMissing) return merged;
  for (const item of fallback) {
    const id = itemId(item, keys);
    if (id && !used.has(id)) merged.push(item);
  }
  return merged;
}

function cleanText(value: unknown): unknown {
  if (typeof value === "string") {
    return value
      .replaceAll("Manipuri", "Mainpuri")
      .replaceAll("saujiyansgropu", "saujiyansgroup")
      .replaceAll("Admissions open for 2026–27", "Admissions open for 2027–28")
      .replaceAll("Admissions for the 2026–27 session are open.", "Admissions for the 2027–28 session are open.")
      .replaceAll("Admission dates for 2026–27", "Admission dates for 2027–28")
      .replaceAll("Admissions for 2026–27", "Admissions for 2027–28");
  }
  if (Array.isArray(value)) return value.map(cleanText);
  if (isRecord(value)) {
    const next: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value)) {
      next[key] = key === "slug" || key === "href" || key === "id" ? entry : cleanText(entry);
    }
    return next;
  }
  return value;
}

function ensureLink(list: { label: string; href: string }[], label: string, href: string) {
  if (list.some((item) => item.href === href || item.label.toLowerCase() === label.toLowerCase())) {
    return list.map((item) =>
      item.label.toLowerCase() === label.toLowerCase() || item.href === href ? { ...item, href } : item,
    );
  }
  return [...list, { label, href }];
}

function polishMenu(menu: SiteContent["menu"]) {
  const top = (menu.top ?? []).map((item) => {
    if (/sport/i.test(item.label)) return { ...item, href: "/info/sports" };
    if (/skill/i.test(item.label)) return { ...item, href: "/info/skills" };
    return item;
  });
  const items = (menu.items ?? []).map((item) => {
    const links = [...(item.links ?? [])];
    if (/campus life/i.test(item.label)) {
      return {
        ...item,
        links: ensureLink(
          ensureLink(
            ensureLink(ensureLink(links, "Sports", "/info/sports"), "Library", "/info/library"),
            "Transport",
            "/info/transport",
          ),
          "Smart Classes and Laboratories",
          "/info/labs",
        ),
      };
    }
    if (/academic/i.test(item.label)) {
      return { ...item, links: ensureLink(links, "Skill Development", "/info/skills") };
    }
    return {
      ...item,
      links: links.map((link) => {
        if (/sport/i.test(link.label)) return { ...link, href: "/info/sports" };
        if (/skill/i.test(link.label)) return { ...link, href: "/info/skills" };
        return link;
      }),
    };
  });
  return { ...menu, top, items };
}

function polishPrincipals(rows: SiteContent["leaders"]["principals"]) {
  const fallback = defaultSite.leaders.principals;
  return (rows ?? []).map((person, index) => {
    const demo = fallback[index] ?? fallback.find((item) => item.name === person.name);
    const waiting = !person.place || /with the office/i.test(person.place) || !person.image;
    if (!waiting || !demo) return person;
    return {
      ...person,
      place: person.place && !/with the office/i.test(person.place) ? person.place : demo.place,
      image: person.image || demo.image,
      imageAlt: person.imageAlt || demo.imageAlt,
    };
  });
}

function mergeSite(rows: { key: string; value: string }[]) {
  const site = structuredClone(defaultSite) as SiteContent;
  for (const row of rows) {
    if (!(row.key in site)) continue;
    try {
      const saved = JSON.parse(row.value) as Record<string, unknown>;
      const key = row.key as SectionKey;
      const merged = fillMissing(site[key], saved) as SiteContent[SectionKey];
      if (key === "schools" && isRecord(merged)) {
        (merged as SiteContent["schools"]).items = mergeNamedList(
          defaultSite.schools.items,
          (merged as SiteContent["schools"]).items,
          ["slug"],
          false,
          true,
        ) as SiteContent["schools"]["items"];
      }
      if (key === "pages" && isRecord(merged)) {
        (merged as SiteContent["pages"]).items = (
          mergeNamedList(
            defaultSite.pages.items,
            (merged as SiteContent["pages"]).items,
            ["slug"],
            true,
          ) as SiteContent["pages"]["items"]
        ).map((item) => {
          if (item.photos && item.photos.length > 0) return item;
          const fallback = defaultSite.pages.items.find((page) => page.slug === item.slug);
          return fallback?.photos?.length ? { ...item, photos: fallback.photos } : item;
        });
      }
      if (key === "leaders" && isRecord(merged)) {
        (merged as SiteContent["leaders"]).principals = mergeNamedList(
          defaultSite.leaders.principals,
          (merged as SiteContent["leaders"]).principals,
          ["name"],
          true,
        ) as SiteContent["leaders"]["principals"];
      }
      (site[key] as SiteContent[SectionKey]) = merged;
    } catch {
      continue;
    }
  }
  const cleaned = cleanText(site) as SiteContent;
  cleaned.menu = polishMenu(cleaned.menu);
  cleaned.leaders.principals = polishPrincipals(cleaned.leaders.principals);
  return cleaned;
}

export async function getSite() {
  noStore();
  try {
    const { getPrisma } = await import("./prisma");
    const rows = await getPrisma().content.findMany();
    return { site: mergeSite(rows), dbReady: true };
  } catch {
    return { site: mergeSite([]), dbReady: false };
  }
}

export async function saveSection(key: SectionKey, value: unknown) {
  const { getPrisma } = await import("./prisma");
  const current = defaultSite[key];
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Section must be an object");
  }
  const next = { ...current, ...(value as object) };
  await getPrisma().content.upsert({
    where: { key },
    create: { key, value: JSON.stringify(next) },
    update: { value: JSON.stringify(next) },
  });
}
