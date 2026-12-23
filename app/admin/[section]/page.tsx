import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SectionForm } from "@/components/admin/SectionForm";
import { adminGuide } from "@/lib/admin-guide";
import { findSection } from "@/lib/admin-sections";
import { type SectionKey } from "@/lib/defaults";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Edit section", robots: { index: false, follow: false } };

export default async function EditSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (section === "schools") redirect("/admin/schools");
  if (section === "pages") redirect("/admin/pages");
  const definition = findSection(section);
  if (!definition) notFound();
  const { site } = await getSite();
  const initial = site[definition.key as SectionKey] as Record<string, unknown>;
  const step = adminGuide.flatMap((group) => group.steps).find((item) => item.href === `/admin/${section}`);
  const withForm = definition.key === "schools" ? findSection("network") : definition.key === "leaders" ? findSection("team") : null;

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-maroon">{step?.label ?? definition.label}</h1>
      <p className="mt-2 text-ink/70">{step?.note ?? definition.hint}</p>
      <a className="mt-3 inline-flex text-sm font-semibold text-maroon underline" href={definition.view} target="_blank" rel="noreferrer">
        See this on the website
      </a>
      {definition.key === "leaders" && withForm ? (
        <div className="mt-8 rounded-[28px] bg-white p-5 shadow-card sm:p-8">
          <h2 className="text-lg font-bold text-maroon">The heading above the names</h2>
          <div className="mt-6">
            <SectionForm
              sectionKey={withForm.key}
              fields={withForm.fields}
              initial={site[withForm.key as SectionKey] as Record<string, unknown>}
              viewHref={withForm.view}
            />
          </div>
        </div>
      ) : null}
      <div className="mt-8 rounded-[28px] bg-white p-5 shadow-card sm:p-8">
        {definition.key === "leaders" ? <h2 className="mb-6 text-lg font-bold text-maroon">The people</h2> : null}
        {definition.key === "schools" ? <h2 className="mb-6 text-lg font-bold text-maroon">Each school</h2> : null}
        <SectionForm sectionKey={definition.key} fields={definition.fields} initial={initial} viewHref={definition.view} />
      </div>
      {definition.key === "schools" && withForm ? (
        <div className="mt-8 rounded-[28px] bg-white p-5 shadow-card sm:p-8">
          <h2 className="text-lg font-bold text-maroon">The line above the schools</h2>
          <div className="mt-6">
            <SectionForm
              sectionKey={withForm.key}
              fields={withForm.fields}
              initial={site[withForm.key as SectionKey] as Record<string, unknown>}
              viewHref={withForm.view}
            />
          </div>
        </div>
      ) : null}
      {definition.key === "network" ? (
        <div className="mt-6 rounded-[28px] border border-[#E5BD65]/60 bg-white p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-maroon">Branch photos</h2>
              <p className="mt-1 max-w-md text-sm text-ink/70">
                These are the four school cards on the home page. Change a photo, name, or city under Schools.
              </p>
            </div>
            <Link href="/admin/schools" className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-maroon">
              Edit photos
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {site.schools.items.map((school) => (
              <li key={school.slug} className="text-center">
                <img
                  src={school.image}
                  alt=""
                  className="mx-auto h-16 w-16 rounded-full object-cover ring-4 ring-gold"
                />
                <p className="mt-2 text-sm font-semibold text-maroon">{school.name}</p>
                <p className="text-xs text-ink/60">{school.city}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
