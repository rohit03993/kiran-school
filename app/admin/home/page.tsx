import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdmissionsEditor } from "@/components/admin/AdmissionsEditor";
import { ChoiceList, PartFrame } from "@/components/admin/ChoiceList";
import { HashJump } from "@/components/admin/HashJump";
import { SectionForm } from "@/components/admin/SectionForm";
import { findSection } from "@/lib/admin-sections";
import { type SectionKey } from "@/lib/defaults";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Home page", robots: { index: false, follow: false } };

const parts: { id: string; title: string; note: string; keys: SectionKey[] }[] = [
  {
    id: "banner",
    title: "Banner",
    note: "The large words, the gold Apply button, the photos that change, and the homepage video.",
    keys: ["hero"],
  },
  {
    id: "opening",
    title: "Opening words",
    note: "The heading and the paragraph under the banner.",
    keys: ["intro"],
  },
  {
    id: "numbers",
    title: "Four numbers",
    note: "Each card has a figure, the note on the back, and a photo.",
    keys: ["stats"],
  },
  {
    id: "schools",
    title: "Schools",
    note: "Open one school. Change the logo, photo, principal, phone, and words.",
    keys: ["schools", "network"],
  },
  {
    id: "teaching",
    title: "How children are taught",
    note: "The six coloured cards. Open one card, change it, then press Save.",
    keys: ["benefits"],
  },
  {
    id: "boards",
    title: "Boards of study",
    note: "CBSE, CISCE, and the UP Board.",
    keys: ["collaborations"],
  },
  {
    id: "leaders",
    title: "Leaders",
    note: "The heading, then each person. A photograph is optional.",
    keys: ["team", "leaders"],
  },
  {
    id: "toppers",
    title: "Toppers",
    note: "The session, the heading, and each student.",
    keys: ["toppers"],
  },
  {
    id: "admissions",
    title: "Admissions",
    note: "The left side is the heading and the phone buttons. The right side is the apply form.",
    keys: ["join"],
  },
  {
    id: "news",
    title: "News",
    note: "The heading and each story.",
    keys: ["insights"],
  },
];

export default async function HomeEditorPage({ searchParams }: { searchParams: Promise<{ part?: string }> }) {
  const { part: selected } = await searchParams;
  if (selected === "schools") redirect("/admin/schools");
  const index = parts.findIndex((part) => part.id === selected);
  const current = index >= 0 ? parts[index] : null;

  if (!current) {
    return (
      <>
        <HashJump base="/admin/home" />
        <ChoiceList
          title="Home page"
          intro="Pick one part. Only that part opens. The others stay closed until you choose them."
          items={parts.map((part) => ({
            href: part.id === "schools" ? "/admin/schools" : `/admin/home?part=${part.id}`,
            title: part.title,
            note: part.note,
          }))}
        />
      </>
    );
  }

  const { site } = await getSite();
  const prev = index > 0 ? parts[index - 1] : null;
  const next = index < parts.length - 1 ? parts[index + 1] : null;

  return (
    <PartFrame
      backHref="/admin/home"
      backLabel="← All parts of the home page"
      title={current.title}
      note={current.note}
      wide={current.id === "admissions"}
      prev={prev ? { href: `/admin/home?part=${prev.id}`, title: prev.title } : undefined}
      next={next ? { href: `/admin/home?part=${next.id}`, title: next.title } : undefined}
    >
      {current.keys.map((key) => {
        if (key === "join") return <AdmissionsEditor key={key} initial={site.join} />;
        const definition = findSection(key);
        if (!definition) return null;
        return (
          <div key={key} className="mt-6 border-t border-black/5 pt-6 first:mt-0 first:border-t-0 first:pt-0">
            {current.keys.length > 1 ? <h2 className="mb-4 text-lg font-bold text-maroon">{definition.label}</h2> : null}
            <SectionForm
              sectionKey={definition.key}
              fields={definition.fields}
              initial={site[key] as Record<string, unknown>}
              viewHref={definition.view}
            />
          </div>
        );
      })}
    </PartFrame>
  );
}
