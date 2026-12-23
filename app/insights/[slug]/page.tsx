import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { RichText } from "@/components/RichText";
import { Container } from "@/components/ui";
import { getSite } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { site } = await getSite();
  const item = site.insights.items.find((entry) => entry.slug === slug);
  return { title: item?.title ?? "Insight", description: item?.excerpt || "School news from Saujiyans Group of Institutions." };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { site } = await getSite();
  const item = site.insights.items.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <main id="content" className="lg:pt-[var(--site-header)]">
      <div className="relative aspect-[4/3] bg-[#1A120C] lg:aspect-auto lg:h-[42vh] lg:min-h-[280px]">
        <Image src={item.image} alt={item.imageAlt} fill priority sizes="100vw" className="object-cover object-center" />
      </div>
      <article className="bg-white py-14">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon">
            {item.campus} · {item.date}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{item.title}</h1>
          <div className="mt-8 space-y-5 text-lg leading-8 text-ink/80">
            {item.body.filter(Boolean).map((paragraph, index) => (
              <div key={`${index}-${paragraph.slice(0, 24)}`}><RichText value={paragraph} /></div>
            ))}
          </div>
        </Container>
      </article>
    </main>
  );
}
