import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { RichText } from "@/components/RichText";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp, or send an enquiry to Saujiyans Group of Institutions in Mainpuri and Agra.",
};

export default async function ContactPage() {
  const { site } = await getSite();
  return (
    <main id="content">
      <PageHero kicker={site.contact.kicker} title={site.contact.title} text={site.contact.text} />
      <section className="bg-white py-14">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[28px] bg-maroon p-8 text-white">
            <h2 className="text-2xl font-semibold">{site.contact.asideTitle}</h2>
            <div className="mt-4 text-white/80"><RichText value={site.contact.asideText} /></div>
            <dl className="mt-8 space-y-4">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-white/60">Email</dt>
                <dd className="mt-1">{site.brand.email}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-white/60">Phone</dt>
                <dd className="mt-1">{site.brand.phone}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              {site.settings.whatsapp ? (
                <a
                  href={`https://wa.me/${site.settings.whatsapp.replace(/[^\d]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#1F8A4C] px-4 py-2 text-sm font-semibold text-white"
                >
                  WhatsApp
                </a>
              ) : null}
              {site.settings.callNumber ? (
                <a href={`tel:${site.settings.callNumber.replace(/[^\d+]/g, "")}`} className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-maroon">
                  Call Now
                </a>
              ) : null}
            </div>
          </div>
          <div className="rounded-[28px] bg-mist p-6 sm:p-8">
            <EnquiryForm tone="plain" emailTo={site.brand.email} schools={site.schools.items.map((school) => school.name)} labels={site.form} />
          </div>
        </Container>
      </section>
    </main>
  );
}
