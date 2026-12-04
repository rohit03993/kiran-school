import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main id="content">
      <PageHero
        kicker="Privacy"
        title="What the enquiry form keeps"
        text="This note says what the form on this website does. A lawyer should still write the full privacy policy before a public launch."
      />
      <section className="bg-white py-14">
        <Container className="max-w-3xl space-y-4 text-base leading-7 text-ink/80 sm:text-lg">
          <p>The form asks for your name, email, the type of enquiry, and a message. Those four things are saved so the school office can reply.</p>
          <p>You can also choose to open the message in your own email app. That copy goes only where you send it.</p>
          <p>The office uses the message to answer a question about admission, a visit, or a job. It is not a public comment.</p>
          <p>To ask for a change, or to ask the office to remove a message, write to drk3samainpuri@gmail.com or call +91 94584 73347.</p>
        </Container>
      </section>
    </main>
  );
}
