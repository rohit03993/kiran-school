import type { Metadata } from "next";
import { GuideCard } from "@/components/HomeSections";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Leadership" };

export default async function LeadershipPage() {
  const { site } = await getSite();
  return (
    <main id="content">
      <PageHero kicker={site.leaders.kicker} title={site.leaders.title} text="The three leaders are above. Each school principal is listed once below." />
      <section className="bg-white py-16">
        <Container>
          <div className="flex flex-wrap justify-center gap-4">
            {site.leaders.directors.map((person) => (
              <GuideCard key={`${person.role}-${person.name}`} person={person} />
            ))}
          </div>
          <h2 className="mt-12 text-center text-2xl font-bold tracking-tight text-[#30002F]">Principals of the four schools</h2>
          <div className="mt-6 flex justify-center gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
            {site.leaders.principals.map((person) => (
              <GuideCard key={`${person.name}-${person.place}`} person={person} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
