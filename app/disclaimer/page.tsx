import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Disclaimer" };

export default async function DisclaimerPage() {
  const { site } = await getSite();
  const email = site.brand.email;
  const phone = site.brand.phone;
  const address = site.brand.address;

  return (
    <main id="content">
      <PageHero
        kicker="Disclaimer"
        title="Where these facts come from"
        text="The school pages use the details the office has saved on this website. A few items are still waiting for the office."
      />
      <section className="bg-white py-14">
        <Container className="max-w-3xl space-y-4 text-base leading-7 text-ink/80 sm:text-lg">
          <p>
            Dr. Kiran Saujiya Senior Secondary Educational Academy is an initiative of the SMT. Susheela Yadav and Kitabi Devi Charitable Trust. The affiliation number is 2131714. The campus is at {address}.
          </p>
          <p>
            The Mainpuri office phone is {phone}. The office email is {email}. The ICSE desk is +91 74172 21513. The State Board desk is +91 82180 71055.
          </p>
          <p>
            Class results on the Achievements page are the names the academy published for 2025–26. Two lines from that list are left out: one mark is not a possible percentage, and one Class 9 line has no student name.
          </p>
          <p>
            Photographs on the website can be changed from the school Admin. A photograph of the Agra building will be added when the office shares it.
          </p>
          <p>
            Dr. Kiran Saujiya School Taj City Agra uses the admission desk +91 74172 21513 and the email [REDACTED]. The Agra street address is not printed here until the office shares it. Fee amounts, the document list, and the full session calendar are given by the office.
          </p>
        </Container>
      </section>
    </main>
  );
}
