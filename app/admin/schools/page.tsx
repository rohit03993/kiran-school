import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddSchoolButton, SchoolEditor } from "@/components/admin/SchoolEditor";
import { SectionForm } from "@/components/admin/SectionForm";
import { findSection } from "@/lib/admin-sections";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Schools", robots: { index: false, follow: false } };

export default async function AdminSchoolsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; back?: string }>;
}) {
  const { school: slug, back } = await searchParams;
  const { site } = await getSite();
  const schools = site.schools;
  const backHref = back?.startsWith("/admin/") ? back : "/admin/schools";

  if (slug) {
    const index = schools.items.findIndex((item) => item.slug === slug);
    if (index < 0) notFound();
    const school = schools.items[index];
    return (
      <div className="mx-auto max-w-3xl">
        <Link href={backHref} className="text-sm font-semibold text-maroon">
          {backHref.startsWith("/admin/menu") ? "← Back to the menu" : "← All schools"}
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-maroon">{school.name}</h1>
        <p className="mt-2 text-ink/70">
          {school.board}, {school.city}. Change the photos first, then the words. Press Save when you finish.
        </p>
        <a className="mt-3 inline-flex text-sm font-semibold text-maroon underline" href={`/schools/${school.slug}`} target="_blank" rel="noreferrer">
          See this school on the website
        </a>
        <div className="mt-6">
          <SchoolEditor initial={schools} index={index} />
        </div>
      </div>
    );
  }

  const network = findSection("network");
  const pageFields = [
    { type: "text" as const, name: "pageKicker", label: "Small label on the schools page" },
    { type: "text" as const, name: "pageTitle", label: "Heading on the schools page" },
    { type: "textarea" as const, name: "pageText", label: "Sentence on the schools page" },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-maroon/55">Daily work</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-maroon">Schools</h1>
          <p className="mt-2 max-w-2xl text-ink/70">Open one school. Change its photo, logo, principal, phone, and words.</p>
        </div>
        <AddSchoolButton initial={schools} />
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {schools.items.map((school) => (
          <li key={school.slug}>
            <Link href={`/admin/schools?school=${encodeURIComponent(school.slug)}`} className="group block overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-black/5 hover:ring-[#E5BD65]">
              {school.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={school.image} alt="" className="h-40 w-full object-cover" />
              ) : (
                <span className="grid h-40 w-full place-items-center bg-mist text-sm text-ink/40">No photo</span>
              )}
              <span className="block px-5 py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-maroon/60">
                  {school.board} · {school.city}
                </span>
                <span className="mt-1 block text-lg font-bold text-maroon">{school.name}</span>
                <span className="mt-3 inline-flex rounded-full bg-[#FFF6DE] px-3 py-1.5 text-sm font-semibold text-maroon">Edit this school</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {network ? (
        <section className="mt-8 rounded-[28px] bg-white p-5 shadow-card sm:p-8">
          <h2 className="text-lg font-bold text-maroon">Heading above the four schools</h2>
          <p className="mt-1 text-sm text-ink/60">This is the line on the home page, such as “A school for every stage”.</p>
          <div className="mt-6">
            <SectionForm sectionKey="network" fields={network.fields} initial={site.network as Record<string, unknown>} viewHref={network.view} />
          </div>
        </section>
      ) : null}

      <section className="mt-8 rounded-[28px] bg-white p-5 shadow-card sm:p-8">
        <h2 className="text-lg font-bold text-maroon">Words on the schools page</h2>
        <p className="mt-1 text-sm text-ink/60">The heading visitors see when they open All schools.</p>
        <div className="mt-6">
          <SectionForm sectionKey="schools" fields={pageFields} initial={schools as Record<string, unknown>} viewHref="/schools" />
        </div>
      </section>
    </div>
  );
}
