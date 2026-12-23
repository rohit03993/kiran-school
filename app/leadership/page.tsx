import type { Metadata } from "next";
import { GuideCard } from "@/components/HomeSections";
import { PageHero } from "@/components/PageHero";
import { ScrollRow } from "@/components/ScrollRow";
import { Container } from "@/components/ui";
import { orderLeaders, titledLeaderName } from "@/lib/leader-order";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Leaders and principals of Saujiyans Group of Institutions.",
};

export default async function LeadershipPage() {
  const { site } = await getSite();
  return (
    <main id="content">
      <PageHero kicker={site.leaders.kicker} title={site.leaders.title} text={site.leaders.text} />
      <section className="bg-white py-16">
        <Container>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {orderLeaders(site.leaders.directors).map((person) => (
              <GuideCard key={`${person.role}-${person.name}`} person={person} compact displayName={titledLeaderName(person.name)} />
            ))}
          </div>
          <h2 className="mt-12 text-center text-2xl font-bold tracking-tight text-[#30002F]">Principals of the four schools</h2>
          <ScrollRow className="mt-6">
            <div className="flex w-max gap-4 pb-1">
              {site.leaders.principals.map((person) => (
                <GuideCard key={`${person.name}-${person.place}`} person={person} />
              ))}
            </div>
          </ScrollRow>
        </Container>
      </section>
    </main>
  );
}
