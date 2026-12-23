import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { Toppers } from "@/components/Toppers";
import { Container } from "@/components/ui";
import { groupPages } from "@/lib/group-pages";
import { getSite } from "@/lib/site";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return Object.keys(groupPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { site } = await getSite();
  const page = site.pages.items.find((item) => item.slug === slug) ?? groupPages[slug];
  return {
    title: page?.title ?? "Page",
    description: page?.text || "Saujiyans Group of Institutions.",
  };
}

export default async function GroupInfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { site } = await getSite();
  const page = site.pages.items.find((item) => item.slug === slug);
  if (!page) notFound();
  const photos = page.photos ?? [];

  return (
    <main id="content">
      <PageHero kicker={page.kicker} title={page.title} text={page.text} />
      <section className="bg-white py-14">
        <Container className="max-w-3xl space-y-4 text-base leading-7 text-ink/80 sm:text-lg">
          {slug === "gallery" ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {site.gallery.items.map((shot) => (
                <div key={shot.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#1A120C]">
                  <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover object-center" />
                </div>
              ))}
            </div>
          ) : null}
          {slug !== "gallery" && photos.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {photos.map((shot) => (
                <div key={`${shot.src}-${shot.alt}`} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#1A120C]">
                  <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover object-center" />
                </div>
              ))}
            </div>
          ) : null}
          {page.paragraphs.filter(Boolean).map((paragraph, index) => (
            <div key={`${index}-${paragraph.slice(0, 24)}`}><RichText value={paragraph} /></div>
          ))}
          {slug === "map" ? (
            <div className="overflow-hidden rounded-2xl bg-mist">
              <iframe
                title="Mainpuri campus map"
                src="https://maps.google.com/maps?q=Ashok%20Nagar%20Kurawali%20Road%20Mainpuri%20Uttar%20Pradesh%20205001&z=15&output=embed"
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : null}
        </Container>
      </section>
      {slug === "achievements" ? (
        <Toppers
          heading={false}
          session={site.toppers.session}
          place={site.toppers.place}
          title={site.toppers.title}
          text={site.toppers.text}
          groups={site.toppers.groups}
        />
      ) : null}
    </main>
  );
}
