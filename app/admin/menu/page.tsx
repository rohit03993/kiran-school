import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AddMenuButton } from "@/components/admin/AddMenuButton";
import { ChoiceList, PartFrame } from "@/components/admin/ChoiceList";
import { MenuTree } from "@/components/admin/MenuTree";
import { SectionForm } from "@/components/admin/SectionForm";
import { findSection } from "@/lib/admin-sections";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Menu", robots: { index: false, follow: false } };

const parts = [
  { id: "gold", title: "Gold links", note: "The row under the school name. CBSE, ICSE, Hostel, and the rest." },
  { id: "purple", title: "Purple menu", note: "Home, About Us, Our Institutions, and the list under each name." },
  { id: "photos", title: "Photos beside the logo", note: "The pictures that change in the top bar on a large screen." },
  { id: "figures", title: "Small numbers", note: "The four numbers beside the school name." },
  { id: "footer", title: "Links at the bottom", note: "The links in the footer." },
  { id: "schools", title: "Schools at the bottom", note: "The school names in the footer." },
];

const fieldName: Record<string, string> = {
  photos: "photos",
  figures: "figures",
  footer: "footer",
  schools: "footerSchools",
};

export default async function AdminMenuPage({
  searchParams,
}: {
  searchParams: Promise<{ part?: string; item?: string; menu?: string }>;
}) {
  const query = await searchParams;
  if (!query.part && query.menu !== undefined) {
    if (query.menu === "-1") redirect("/admin/menu?part=gold");
    redirect(`/admin/menu?part=purple&item=${encodeURIComponent(query.menu)}`);
  }

  const index = parts.findIndex((part) => part.id === query.part);
  const current = index >= 0 ? parts[index] : null;
  if (!current) {
    return (
      <ChoiceList
        title="Menu"
        intro="Pick one part of the menu. Only that part opens. The others stay closed until you choose them."
        items={parts.map((part) => ({ href: `/admin/menu?part=${part.id}`, title: part.title, note: part.note }))}
      />
    );
  }

  const { site } = await getSite();
  const choices = [
    { href: "/", label: "Home page" },
    { href: "/#home", label: "Top of the home page" },
    { href: "/schools", label: "All schools" },
    ...site.schools.items.map((school) => ({ href: `/schools/${school.slug}`, label: `${school.board}, ${school.city}` })),
    { href: "/leadership", label: "Leaders" },
    { href: "/insights", label: "News" },
    { href: "/careers", label: "Jobs" },
    { href: "/contact", label: "Contact" },
    ...site.pages.items.map((page) => ({ href: `/info/${page.slug}`, label: page.title })),
  ];
  const prev = index > 0 ? parts[index - 1] : null;
  const next = index < parts.length - 1 ? parts[index + 1] : null;
  const neighbours = {
    prev: prev ? { href: `/admin/menu?part=${prev.id}`, title: prev.title } : undefined,
    next: next ? { href: `/admin/menu?part=${next.id}`, title: next.title } : undefined,
  };

  if (current.id === "purple" && query.item === undefined) {
    return (
      <PartFrame
        backHref="/admin/menu"
        backLabel="← All parts of the menu"
        title={current.title}
        note="Choose one menu name. Its pages open on the next screen."
        {...neighbours}
      >
        <ol className="overflow-hidden rounded-[24px] bg-[#F3EEF5]">
          {site.menu.items.map((item, itemIndex) => (
            <li key={`${item.label}-${itemIndex}`} className="border-t border-black/5 first:border-t-0">
              <Link href={`/admin/menu?part=purple&item=${itemIndex}`} className="flex items-center gap-4 bg-white px-4 py-4 hover:bg-[#FFF8EA]">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#FFF6DE] text-sm font-bold text-maroon">
                  {itemIndex + 1}
                </span>
                <span className="text-lg font-semibold text-maroon">{item.label || "New menu"}</span>
                <span className="ml-auto text-sm text-ink/50">{item.links?.length ?? 0} pages</span>
                <span className="text-xl leading-none text-maroon/40" aria-hidden>
                  ›
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <AddMenuButton menu={site.menu} />
      </PartFrame>
    );
  }

  if (current.id === "purple") {
    const itemIndex = Number(query.item);
    const item = site.menu.items[itemIndex];
    if (!item || !Number.isInteger(itemIndex)) redirect("/admin/menu?part=purple");
    const previous = itemIndex > 0 ? site.menu.items[itemIndex - 1] : null;
    const following = itemIndex < site.menu.items.length - 1 ? site.menu.items[itemIndex + 1] : null;
    return (
      <PartFrame
        backHref="/admin/menu?part=purple"
        backLabel="← All menus"
        title={item.label || "New menu"}
        note="Change the name and the pages under it. Press Save. Edit page changes the words on that page."
        prev={previous ? { href: `/admin/menu?part=purple&item=${itemIndex - 1}`, title: previous.label || "Menu" } : undefined}
        next={following ? { href: `/admin/menu?part=purple&item=${itemIndex + 1}`, title: following.label || "Menu" } : undefined}
      >
        <MenuTree initial={site.menu} choices={choices} start={itemIndex} focus="item" />
      </PartFrame>
    );
  }

  if (current.id === "gold") {
    return (
      <PartFrame
        backHref="/admin/menu"
        backLabel="← All parts of the menu"
        title={current.title}
        note={current.note}
        {...neighbours}
      >
        <MenuTree initial={site.menu} choices={choices} start={-1} focus="gold" />
      </PartFrame>
    );
  }

  const definition = findSection("menu");
  const field = definition?.fields.find((entry) => entry.name === fieldName[current.id]);

  return (
    <PartFrame backHref="/admin/menu" backLabel="← All parts of the menu" title={current.title} note={current.note} {...neighbours}>
      {definition && field ? (
        <SectionForm sectionKey="menu" fields={[field]} initial={site.menu as Record<string, unknown>} viewHref={definition.view} />
      ) : null}
    </PartFrame>
  );
}
