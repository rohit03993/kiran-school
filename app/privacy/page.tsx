import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

export default async function PrivacyPage() {
  const { site } = await getSite();
  const email = site.brand.email;
  const phone = site.brand.phone;
  const address = site.brand.address;

  const sections = [
    {
      title: "Who this note is for",
      paragraphs: [
        "This note is for parents, guardians, visitors, and people who write to Saujiyans Group of Institutions through saujiyansgroup.com.",
        `The site is managed and operated by SMT. Susheela Yadav and Kitabi Devi Charitable Trust. The office that reads messages is at ${address}.`,
      ],
    },
    {
      title: "The schools this covers",
      paragraphs: [
        "Dr. Kiran Saujiya Senior Secondary Educational Academy, CBSE, Mainpuri, affiliation 2131714. Admission desk: +91 94584 73347 and +91 83958 82403.",
        "Dr. Kiran Saujiya ICSE School, Mainpuri, CISCE affiliation UP-513. ICSE desk: +91 74172 21513.",
        "Adarsh Rashtriya Aavasiya Vidyalay, the UP Board school in Mainpuri. State Board desk: +91 82180 71055.",
        "Dr. Kiran Saujiya School Taj City Agra, CBSE. Admission desk: +91 74172 21513. Email: [REDACTED]. The Agra street address will be printed when the office shares it.",
      ],
    },
    {
      title: "What the website asks for",
      paragraphs: [
        "You can read the site without giving your name. The enquiry form first asks what the note is about: Admissions, a campus visit, careers, or a general question. An admission note asks for the student, the parent, a mobile number, the class, the city, and the school. The other notes ask for a name, a mobile number, and the details that match that question.",
        "Those answers are saved for the school office so someone can reply. They are not shown on the public website.",
        `After the form is saved, you may choose to open the same note in your own email app. That copy goes only to the address you send it to. The office email is ${email}.`,
      ],
    },
    {
      title: "Why the office keeps it",
      paragraphs: [
        "The office uses the message to answer a question about a class, a visit, or a teaching post, and to know which school you asked about.",
        "The site does not take fee payments. It does not ask for a card number, and it does not keep a payment record.",
        "The public pages do not ask you to make an account. A sign-in cookie is used only for the school’s own admin page, and only after a staff member signs in.",
      ],
    },
    {
      title: "Who can see a message",
      paragraphs: [
        "Enquiry messages are for the office of the trust and the schools named above. They are not sold, and they are not placed in a public list.",
        "A parent or guardian should be the person who sends an enquiry about a child. The form is not a page for a child to open an account.",
      ],
    },
    {
      title: "Asking for a change or removal",
      paragraphs: [
        `Write to ${email} or call ${phone}. Say the name and email used on the form, and whether you want the message corrected or removed.`,
        "The office will use those details only to find the right message.",
      ],
    },
    {
      title: "Other websites",
      paragraphs: [
        "A link on this site may open another website, such as a board or a map. That website has its own rules. This note covers saujiyansgroup.com only.",
      ],
    },
    {
      title: "Updates",
      paragraphs: [
        "If this note changes, the new words will be on this page. This version is dated 23 December 2026.",
      ],
    },
  ];

  return (
    <main id="content">
      <PageHero
        kicker="Privacy policy"
        title="How this website treats your message"
        text="Saujiyans Group of Institutions is managed and operated by SMT. Susheela Yadav and Kitabi Devi Charitable Trust. This page says what the enquiry form keeps, and who can read it."
      />
      <section className="bg-white py-14">
        <Container className="max-w-3xl space-y-10 text-base leading-7 text-ink/80 sm:text-lg">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-2xl font-bold tracking-tight text-maroon">{section.title}</h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </Container>
      </section>
    </main>
  );
}
