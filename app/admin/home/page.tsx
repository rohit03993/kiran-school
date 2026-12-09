import type { Metadata } from "next";
import { SectionForm } from "@/components/admin/SectionForm";
import { findSection } from "@/lib/admin-sections";
import { type SectionKey } from "@/lib/defaults";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Home page", robots: { index: false, follow: false } };

const parts: { id: string; title: string; note: string; keys: SectionKey[] }[] = [
  {
    id: "banner",
    title: "1. Banner",
    note: "The large words and the photos that change. On a phone only the photos show.",
    keys: ["hero"],
  },
  {
    id: "opening",
    title: "2. Opening words",
    note: "The heading and the paragraph under the banner.",
    keys: ["intro"],
  },
  {
    id: "numbers",
    title: "3. Four numbers",
    note: "Each card has a figure, the note on the back, and a photo.",
    keys: ["stats"],
  },
  {
    id: "schools",
    title: "4. Schools",
    note: "Change the heading, then each school photo. Add school puts another card in the row. One photo is used on the large pictures, the circles, and the school page.",
    keys: ["schools", "network"],
  },
  {
    id: "teaching",
    title: "5. How children are taught",
    note: "The six coloured cards. The colours stay as they are.",
    keys: ["benefits"],
  },
  {
    id: "boards",
    title: "6. Boards of study",
    note: "CBSE, CISCE, and the UP Board.",
    keys: ["collaborations"],
  },
  {
    id: "leaders",
    title: "7. Leaders",
    note: "The heading, then each person. Upload a photograph, or leave it empty to show initials.",
    keys: ["team", "leaders"],
  },
  {
    id: "toppers",
    title: "8. Toppers",
    note: "The session, the heading, and each student. A student needs a name, a class, marks, and a photograph.",
    keys: ["toppers"],
  },
  {
    id: "admissions",
    title: "9. Admissions",
    note: "The heading, the background photo, and the phone numbers. Keep each number written as +91.",
    keys: ["join"],
  },
  {
    id: "news",
    title: "10. News",
    note: "The heading and each story. Each story has its own photo.",
    keys: ["insights"],
  },
];

export default async function HomeEditorPage() {
  const { site } = await getSite();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-maroon">Home page</h1>
      <p className="mt-2 text-ink/70">
        These are the parts of the front page, from top to bottom. Change the words or the photo in one part, then press Save on that part.
      </p>
      <nav className="sticky top-0 z-20 -mx-5 mt-6 flex gap-2 overflow-x-auto bg-mist px-5 py-3 sm:-mx-8 sm:px-8">
        {parts.map((part) => (
          <a
            key={part.id}
            href={`#${part.id}`}
            className="shrink-0 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-maroon shadow-card"
          >
            {part.title.replace(/^\d+\.\s/, "")}
          </a>
        ))}
      </nav>
      <div className="mt-4 space-y-8">
        {parts.map((part) => (
          <section key={part.id} id={part.id} className="scroll-mt-16 rounded-[28px] bg-white p-5 shadow-card sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-maroon">{part.title}</h2>
            <p className="mt-2 text-sm leading-6 text-ink/70">{part.note}</p>
            {part.keys.map((key) => {
              const definition = findSection(key);
              if (!definition) return null;
              return (
                <div key={key} className="mt-6 border-t border-black/5 pt-6">
                  {part.keys.length > 1 ? <h3 className="mb-4 text-lg font-bold text-maroon">{definition.label}</h3> : null}
                  <SectionForm
                    sectionKey={definition.key}
                    fields={definition.fields}
                    initial={site[key] as Record<string, unknown>}
                    viewHref={definition.view}
                  />
                </div>
              );
            })}
          </section>
        ))}
      </div>
    </div>
  );
}
