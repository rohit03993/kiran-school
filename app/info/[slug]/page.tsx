import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Toppers } from "@/components/Toppers";
import { Container } from "@/components/ui";
import { groupPages } from "@/lib/group-pages";

const campusShots = [
  { src: "/gallery/campus-building.jpg", alt: "Dr. Kiran Saujiya CBSE school building in Mainpuri" },
  { src: "/header/building-2.jpg", alt: "ICSE Dr. Kiran Saujiya School building" },
  { src: "/gallery/computer-lab.jpg", alt: "Students working in the computer lab" },
  { src: "/gallery/biology-lab.jpg", alt: "Students at the microscopes in the biology lab" },
  { src: "/gallery/chemistry-lab.jpg", alt: "Students in a science practical" },
  { src: "/gallery/science-class.jpg", alt: "Students in the science laboratory" },
];

export function generateStaticParams() {
  return Object.keys(groupPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = groupPages[slug];
  return { title: page?.title ?? "Page" };
}

export default async function GroupInfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = groupPages[slug];
  if (!page) notFound();

  return (
    <main id="content">
      <PageHero kicker={page.kicker} title={page.title} text={page.text} />
      <section className="bg-white py-14">
        <Container className="max-w-3xl space-y-4 text-base leading-7 text-ink/80 sm:text-lg">
          {slug === "gallery" ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {campusShots.map((shot) => (
                <div key={shot.src} className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
              ))}
            </div>
          ) : null}
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {page.groups?.map((group) => (
            <div key={group.heading} className="pt-4">
              <h2 className="font-display text-2xl text-[#30002F]">{group.heading}</h2>
              <ul className="mt-3 space-y-2">
                {group.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>
      {slug === "achievements" ? <Toppers heading={false} /> : null}
    </main>
  );
}
