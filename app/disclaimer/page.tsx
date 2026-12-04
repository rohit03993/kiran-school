import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <main id="content">
      <PageHero
        kicker="Disclaimer"
        title="Where these facts come from"
        text="The Mainpuri CBSE pages use the academy’s own published details. A few items are still waiting for the office."
      />
      <section className="bg-white py-14">
        <Container className="max-w-3xl space-y-4 text-base leading-7 text-ink/80 sm:text-lg">
          <p>
            Dr. Kiran Saujiya Senior Secondary Educational Academy is an initiative of the SMT. Susheela Yadav and Kitabi Devi Charitable Trust. The affiliation number is 2131714. The campus is at Ashok Nagar, Kurawali Road, Mainpuri, Uttar Pradesh 205001.
          </p>
          <p>
            Phone +91 94584 73347 and email drk3samainpuri@gmail.com are the contact details published by that academy. The second Mainpuri number, +91 83958 82403, and the ICSE desk +91 74172 21513 are the group’s own admission numbers.
          </p>
          <p>
            Class results on the Achievements page are the names the academy published for 2025–26. Two lines from that list are left out: one mark is not a possible percentage, and one Class 9 line has no student name.
          </p>
          <p>
            The three building photographs in the header are of Saujiyans campuses. Many other photographs on the site are still stand-in pictures, not photographs of a classroom or a laboratory.
          </p>
          <p>
            The Agra school’s street and phone are not on the academy site yet. Fee amounts, the document list, and the full session calendar are given by the office, not printed here.
          </p>
        </Container>
      </section>
    </main>
  );
}
