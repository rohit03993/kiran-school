import type { Metadata } from "next";
import { MenuTree } from "@/components/admin/MenuTree";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Menu", robots: { index: false, follow: false } };

export default async function AdminMenuPage({ searchParams }: { searchParams: Promise<{ menu?: string }> }) {
  const { menu } = await searchParams;
  const { site } = await getSite();
  const start = Number(menu);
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

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-maroon">Menu and its pages</h1>
      <p className="mt-2 text-ink/70">Choose a menu. Each line is one page under it. Edit page changes the words.</p>
      <div className="mt-6">
        <MenuTree initial={site.menu} choices={choices} start={Number.isFinite(start) ? start : 1} />
      </div>
    </div>
  );
}
