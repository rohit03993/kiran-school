import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { RichText } from "@/components/RichText";
import { Container, Pill } from "@/components/ui";
import type { School } from "@/lib/data";
import { getSite } from "@/lib/site";

function findSchool(items: School[], slug: string) {
  const exact = items.find((item) => item.slug === slug);
  if (exact) return exact;
  if (slug !== "adarsh-rashtriya-aavasiya-vidyalay") return undefined;
  return items.find((item) => item.slug.toLowerCase() === "up-board" || /aavasiya/i.test(item.name));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { site } = await getSite();
  const school = findSchool(site.schools.items, slug);
  return {
    title: school?.name ?? "School",
    description: school
      ? `${school.name}, ${school.board} school in ${school.city}. ${school.grades}.`
      : "A school of Saujiyans Group of Institutions.",
  };
}

export default async function SchoolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { site } = await getSite();
  const school = findSchool(site.schools.items, slug);
  if (!school) notFound();
  const website = school.website?.trim() || `/schools/${school.slug}`;

  return (
    <main id="content" className="lg:pt-[var(--site-header)]">
      <div className="relative aspect-[4/3] bg-[#1A120C] lg:aspect-auto lg:h-[48vh] lg:min-h-[320px]">
        <Image src={school.image} alt={school.imageAlt} fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/30 to-transparent" />
        <Container className="absolute inset-x-0 bottom-0 pb-16 pr-28 text-white lg:pb-10 lg:pr-8">
          <p className="text-sm uppercase tracking-[0.14em]">
            {school.board ? `${school.board} · ` : ""}
            {school.city}, {school.state}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">{school.name}</h1>
        </Container>
      </div>
      <section className="bg-white py-14">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="relative block h-20 w-20 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-[#E5BD65]">
                <Image src={school.logo || "/logo.png"} alt={`${school.name} logo`} fill sizes="80px" className="object-contain p-1.5" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-maroon">{school.board}</p>
                <p className="mt-1 text-base text-ink/75">{school.address || `${school.city}, ${school.state}`}</p>
              </div>
            </div>
            <div className="mt-6 text-lg leading-8 text-ink/80"><RichText value={school.blurb} /></div>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-mist p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon">Grades</dt>
                <dd className="mt-2 text-lg font-semibold">{school.grades}</dd>
              </div>
              <div className="rounded-2xl bg-mist p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon">Students</dt>
                <dd className="mt-2 text-lg font-semibold">{school.students}</dd>
              </div>
              {school.phone ? (
                <div className="rounded-2xl bg-mist p-5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon">Phone</dt>
                  <dd className="mt-2 text-lg font-semibold">
                    <a href={`tel:${school.phone.replace(/[^\d+]/g, "")}`}>{school.phone}</a>
                  </dd>
                </div>
              ) : null}
              {school.email ? (
                <div className="rounded-2xl bg-mist p-5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon">Email</dt>
                  <dd className="mt-2 break-all text-lg font-semibold">
                    <a href={`mailto:${school.email}`}>{school.email}</a>
                  </dd>
                </div>
              ) : null}
            </dl>
            {school.principalName || school.principalMessage ? (
              <div className="mt-10 rounded-[28px] bg-mist p-6">
                <h2 className="text-xl font-semibold text-maroon">Principal</h2>
                <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
                  {school.principalPhoto ? (
                    <span className="relative block h-28 w-28 shrink-0 overflow-hidden rounded-full bg-[#30002F] ring-2 ring-[#E5BD65]">
                      <Image src={school.principalPhoto} alt={school.principalName || "Principal"} fill sizes="112px" className="photo-fit" />
                    </span>
                  ) : null}
                  <div>
                    {school.principalName ? <p className="text-lg font-bold text-maroon">{school.principalName}</p> : null}
                    {school.principalMessage ? <div className="mt-2 text-base leading-7 text-ink/80"><RichText value={school.principalMessage} /></div> : null}
                  </div>
                </div>
              </div>
            ) : null}
            {school.achievements ? (
              <div className="mt-8">
                <h2 className="text-xl font-semibold text-maroon">Achievements and results</h2>
                <div className="mt-3 text-base leading-7 text-ink/80"><RichText value={school.achievements} /></div>
              </div>
            ) : null}
            {school.activities ? (
              <div className="mt-8">
                <h2 className="text-xl font-semibold text-maroon">Activities and awards</h2>
                <div className="mt-3 text-base leading-7 text-ink/80"><RichText value={school.activities} /></div>
              </div>
            ) : null}
          </div>
          <aside className="rounded-[28px] bg-mist p-7">
            <h2 className="text-xl font-semibold">On this campus</h2>
            <ul className="mt-4 space-y-2">
              {school.facilities.filter(Boolean).map((item) => (
                <li key={item} className="border-b border-black/10 py-2 last:border-0">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <Pill href="/contact" tone="solid">
                Admissions enquiry
              </Pill>
              {website.startsWith("http") ? (
                <a href={website} target="_blank" rel="noreferrer" className="text-center text-sm font-semibold text-maroon underline">
                  Open the school website
                </a>
              ) : null}
            </div>
          </aside>
        </Container>
      </section>
    </main>
  );
}
