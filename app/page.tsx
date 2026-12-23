import { Hero } from "@/components/Hero";
import { HomeVideo } from "@/components/HomeVideo";
import { PhoneFigures } from "@/components/PhoneFigures";
import {
  Benefits,
  Collaborations,
  Intro,
  JoinBand,
  NetworkBand,
  News,
  Stats,
  Team,
} from "@/components/HomeSections";
import { Toppers } from "@/components/Toppers";
import { getSite } from "@/lib/site";

export default async function HomePage() {
  const { site } = await getSite();

  return (
    <main id="content">
      <Hero {...site.hero} />
      <PhoneFigures figures={site.menu.figures} />
      <HomeVideo video={site.hero.video} title={site.hero.videoTitle} text={site.hero.videoText} />
      <Intro {...site.intro} />
      <Stats {...site.stats} />
      <Benefits {...site.benefits} />
      <NetworkBand title={site.network.title} text={site.network.text} schools={site.schools.items} />
      <Collaborations title={site.collaborations.title} text={site.collaborations.text} partners={site.collaborations.items} />
      <Team {...site.team} leaders={site.leaders.directors} heads={site.leaders.principals} />
      <Toppers
        session={site.toppers.session}
        place={site.toppers.place}
        title={site.toppers.title}
        text={site.toppers.text}
        groups={site.toppers.groups}
      />
      <JoinBand {...site.join} emailTo={site.brand.email} schools={site.schools.items} labels={site.form} />
      <News homeLead={site.insights.homeLead} homeAccent={site.insights.homeAccent} items={site.insights.items} />
    </main>
  );
}
