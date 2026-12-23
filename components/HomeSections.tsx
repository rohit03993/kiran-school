import Image from "next/image";
import Link from "next/link";
import { directors, principals, type Guide, type School, type Stat } from "@/lib/data";
import { orderLeaders, titledLeaderName } from "@/lib/leader-order";
import { EnquiryForm, type FormLabels } from "./EnquiryForm";
import { admissionView } from "@/lib/admission-band";
import { RichHeading, RichText } from "./RichText";
import { ScrollRow } from "./ScrollRow";
import { StatCard } from "./StatCard";
import { ArrowIcon, Container, GoldBar, OutlineLink } from "./ui";

function ColumnMark() {
  return (
    <svg viewBox="0 0 48 180" className="hidden h-44 w-10 lg:block" aria-hidden="true">
      <rect x="4" y="8" width="6" height="164" rx="3" fill="#5C1A72" fillOpacity="0.28" />
      <rect x="18" y="8" width="6" height="164" rx="3" fill="#D4AF37" />
      <rect x="32" y="8" width="6" height="164" rx="3" fill="#5C1A72" fillOpacity="0.28" />
    </svg>
  );
}

export function Intro({ heading, body }: { heading: string; body: string }) {
  return (
    <section id="about" className="after relative z-40 scroll-mt-24 bg-mist">
      <Container className="grid items-center gap-6 py-10 lg:grid-cols-[auto_1.15fr_0.85fr] lg:gap-8 lg:py-16">
        <ColumnMark />
        <div>
          <RichHeading as="h2" value={heading} className="text-[2rem] font-bold leading-[1.05] tracking-tight text-maroon sm:text-5xl" />
          <GoldBar className="mt-5" />
        </div>
        <div className="text-base leading-7 text-ink/80"><RichText value={body} /></div>
      </Container>
    </section>
  );
}

export function Stats({ title, items }: { title: string; items: Stat[] }) {
  return (
    <section id="numbers" className="relative z-40 scroll-mt-24 bg-white py-12 lg:py-24">
      <Container>
        <h2 className="mx-auto max-w-3xl text-center text-[2rem] font-bold tracking-tight text-maroon sm:text-5xl">{title}</h2>
        <GoldBar align="center" className="mt-5" />
        <div className="mt-8 grid grid-cols-2 gap-3 xl:grid-cols-4 lg:mt-12 lg:gap-4">
          {items.map((stat) => (
            <StatCard key={stat.label} stat={{ ...stat, image: stat.image || undefined }} />
          ))}
        </div>
      </Container>
    </section>
  );
}

const benefitTones = [
  { card: "bg-white text-[#30002F] shadow-[10px_10px_0_#E5BD65]", body: "text-[#333333]/80" },
  { card: "bg-[#30002F] text-[#FFF8DC] shadow-[10px_10px_0_#C4963A]", body: "text-[#F6E7C1]" },
  { card: "bg-[#FFF5E3] text-[#30002F] shadow-[10px_10px_0_#5C1A72]", body: "text-[#30002F]/75" },
  { card: "bg-gradient-to-b from-[#F8E3A4] to-[#E5BD65] text-[#30002F] shadow-[10px_10px_0_#2A041F]", body: "text-[#2A041F]/80" },
  { card: "bg-[#55143F] text-[#FFF5E3] shadow-[10px_10px_0_#E5BD65]", body: "text-[#F6E7C1]" },
  { card: "bg-white text-[#30002F] shadow-[10px_10px_0_#5C1A72] ring-2 ring-[#E5BD65]", body: "text-[#333333]/80" },
];

function BenefitCard({ title, body, tone }: { title: string; body: string; tone: number }) {
  const style = benefitTones[tone % benefitTones.length];
  return (
    <article
      className={`h-full rounded-[28px] px-5 py-6 transition duration-300 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 sm:rounded-[36px] sm:px-7 sm:py-8 ${style.card}`}
    >
      <h3 className="text-[1.35rem] font-bold leading-tight tracking-tight"><RichText value={title} /></h3>
      <div className={`mt-3 text-[15px] leading-6 ${style.body}`}><RichText value={body} /></div>
    </article>
  );
}

export function Benefits({
  kicker,
  title,
  items,
}: {
  kicker: string;
  title: string;
  items: { title: string; body: string }[];
}) {
  const lead = items.slice(0, 3);
  const tail = items.slice(3);

  return (
    <section id="academics" className="relative z-40 scroll-mt-24 overflow-hidden bg-[#F7F1E4] py-14 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_0%_15%,rgba(92,26,114,0.12),transparent_62%),radial-gradient(42%_48%_at_100%_0%,rgba(229,189,101,0.34),transparent_58%)]" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="mb-8 max-w-md lg:hidden">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C4963A]">{kicker}</p>
          <h2 className="mt-3 text-[1.85rem] font-bold leading-[1.05] tracking-tight text-[#30002F]">{title}</h2>
          <GoldBar className="mt-4" />
        </div>
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-10">
          <div className="hidden lg:block" aria-hidden="true" />
          {lead.map((item, index) => (
            <BenefitCard key={item.title} title={item.title} body={item.body} tone={index} />
          ))}
          <div className="hidden self-end pb-2 lg:block lg:pr-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C4963A]">{kicker}</p>
            <h2 className="mt-3 text-[3.15rem] font-bold leading-[0.92] tracking-tight text-[#30002F] xl:text-[3.5rem]">
              {title}
            </h2>
            <GoldBar className="mt-4" />
          </div>
          {tail.map((item, index) => (
            <BenefitCard key={item.title} title={item.title} body={item.body} tone={index + lead.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

function schoolHref(school: School) {
  const site = school.website?.trim();
  if (site) return site;
  return `/schools/${school.slug}`;
}

export function NetworkBand({ title, text, schools }: { title: string; text: string; schools: School[] }) {
  const shown = schools.slice(0, 4);

  return (
    <section id="schools" className="relative z-40 scroll-mt-24 bg-[#FFF8EA] py-12 lg:py-16">
      <Container>
        <h2 className="text-center text-[2rem] font-bold tracking-tight text-maroon sm:text-5xl">{title}</h2>
        <GoldBar align="center" className="mt-4" />
        <div className="mx-auto mt-3 max-w-xl text-center text-base text-ink/70 sm:text-lg"><RichText value={text} /></div>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {shown.map((school) => {
            const href = schoolHref(school);
            const outside = href.startsWith("http");
            const card = (
              <>
                <span className="relative mx-auto block h-[88px] w-[88px] overflow-hidden rounded-full bg-white ring-2 ring-[#E5BD65] lg:h-28 lg:w-28">
                  <Image src={school.logo || "/logo.png"} alt={`${school.name} logo`} fill sizes="112px" className="object-contain p-2" />
                </span>
                <span className="mt-3 block text-sm font-bold leading-5 text-maroon lg:text-base">{school.board}</span>
                <span className="mt-1 block text-xs leading-4 text-ink/65">{school.city}</span>
                <span className="mt-2 block text-[12px] font-semibold leading-4 text-[#30002F] lg:text-sm">{school.name}</span>
              </>
            );
            const className = "rounded-[24px] bg-white px-3 py-5 text-center shadow-card transition hover:-translate-y-0.5";
            return outside ? (
              <a key={school.slug} href={href} className={className} target="_blank" rel="noreferrer">
                {card}
              </a>
            ) : (
              <Link key={school.slug} href={href} className={className}>
                {card}
              </Link>
            );
          })}
        </div>
        <div className="mt-8 flex justify-center">
          <OutlineLink href="/schools">Find a school</OutlineLink>
        </div>
      </Container>
    </section>
  );
}

export function Collaborations({
  title,
  text,
  partners,
}: {
  title: string;
  text: string;
  partners: { name: string; note?: string }[];
}) {
  const shown = partners.filter((item, index, list) => list.findIndex((partner) => partner.name === item.name) === index);
  return (
    <section id="boards" className="relative z-40 scroll-mt-24 bg-mist py-12 lg:py-16">
      <Container>
        <h2 className="text-center text-[1.85rem] font-bold leading-tight tracking-tight text-maroon sm:text-5xl">{title}</h2>
        <GoldBar align="center" className="mt-4" />
        <div className="mx-auto mt-3 max-w-xl text-center text-ink/70"><RichText value={text} /></div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {shown.map((item) => (
            <article key={item.name} className="rounded-[24px] border border-[#E5BD65] bg-white px-5 py-6 text-center">
              <h3 className="font-display text-[1.65rem] font-bold tracking-tight text-maroon">{item.name}</h3>
              {item.note ? <div className="mt-2 text-sm leading-6 text-ink/75"><RichText value={item.note} /></div> : null}
            </article>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <OutlineLink href="/#schools">Our schools</OutlineLink>
        </div>
      </Container>
    </section>
  );
}

function initials(name: string) {
  const parts = name.replace(/,/g, "").split(" ").filter((part) => part && !part.endsWith("."));
  if (parts[0] === "ICSE") return "IC";
  if (parts[0] === "CBSE") return "CB";
  if (parts[0] === "UP") return "UP";
  return parts
    .filter((part) => part.length > 2)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export function GuideCard({
  person,
  compact = false,
  displayName,
}: {
  person: Guide;
  compact?: boolean;
  displayName?: string;
}) {
  const name = displayName || person.name;
  return (
    <article
      className={`rounded-[24px] border border-[#D4AF37] bg-white shadow-[0_12px_28px_rgba(48,0,47,0.08)] ${
        compact ? "w-full p-3 text-center lg:p-4" : "w-[250px] shrink-0 p-4"
      }`}
    >
      <div
        className={`relative mx-auto overflow-hidden rounded-full border-[3px] border-[#D4AF37] bg-[#30002F] ${
          compact ? "h-[88px] w-[88px] lg:h-28 lg:w-28" : "h-36 w-36"
        }`}
      >
        {person.image ? (
          <Image src={person.image} alt={person.imageAlt || name} fill sizes={compact ? "112px" : "144px"} className={`photo-fit photo-fit-desk ${person.focus || "object-top"}`} />
        ) : (
          <span className={`grid h-full place-items-center font-display font-bold text-[#D4AF37] ${compact ? "text-2xl" : "text-3xl"}`}>{initials(person.name)}</span>
        )}
      </div>
      <p className={`font-semibold uppercase tracking-[0.14em] text-[#8C6418] ${compact ? "mt-3 text-[10px] leading-4 lg:text-[11px]" : "mt-4 text-[11px]"}`}>{person.role}</p>
      <h3 className={`font-bold leading-tight text-[#30002F] ${compact ? "mt-1 text-[15px] lg:text-lg" : "mt-1 text-xl"}`}>{name}</h3>
      <p className={`leading-5 text-[#333333]/75 ${compact ? "mt-1 text-[12px] lg:text-sm" : "mt-1 text-sm"}`}>{person.place}</p>
    </article>
  );
}

export function Team({
  title,
  leaders = directors,
  heads = principals,
}: {
  title: string;
  body?: string;
  people?: { name: string; role: string }[];
  leaders?: Guide[];
  heads?: Guide[];
}) {
  return (
    <section id="leadership" className="relative z-40 scroll-mt-24 bg-white py-12 lg:py-16">
      <Container>
        <h2 className="text-[1.85rem] font-bold leading-tight tracking-tight text-maroon sm:text-5xl">{title}</h2>
        <GoldBar className="mt-4" />
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {orderLeaders(leaders).map((person) => (
            <GuideCard key={`${person.role}-${person.name}`} person={person} compact displayName={titledLeaderName(person.name)} />
          ))}
        </div>
        <h3 className="mt-10 text-center text-lg font-bold tracking-tight text-[#30002F]">Principals of the four schools</h3>
        <ScrollRow className="mt-5">
          <div className="flex w-max gap-4 pb-1">
            {heads.map((person) => (
              <GuideCard key={`${person.name}-${person.place}`} person={person} />
            ))}
          </div>
        </ScrollRow>
      </Container>
      <Container>
        <div className="mt-8">
          <OutlineLink href="/leadership">Know more</OutlineLink>
        </div>
      </Container>
    </section>
  );
}

export function JoinBand({
  title,
  lead = "",
  body,
  emailTo,
  image,
  phones = [],
  formTitle = "Apply for a class",
  formText = "Choose the class and the school, then send the form.",
  schools = [],
  labels,
}: {
  title: string;
  lead?: string;
  body: string;
  emailTo: string;
  image?: string;
  phones?: { label: string; number: string }[];
  formTitle?: string;
  formText?: string;
  schools?: { name: string }[];
  labels?: FormLabels;
}) {
  const { prose, lines } = admissionView(body, phones);

  return (
    <section id="admissions" className="relative z-40 min-h-[340px] scroll-mt-24 overflow-hidden">
      <Image src={image || "/gallery/campus-building.jpg"} alt="" fill sizes="100vw" quality={90} className="photo-fit photo-fit-desk" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#2A041F]/95 via-[#30002F]/90 to-[#55143F]/88" />
      <Container className="relative grid items-start gap-8 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
        <div>
          <h2 className="max-w-xl text-[1.85rem] font-bold leading-tight tracking-tight text-[#E5BD65] lg:text-[3.15rem]">{title}</h2>
          <GoldBar className="mt-4" />
          {lead ? <p className="mt-4 max-w-xl text-base leading-7 text-white/90">{lead}</p> : null}
          {prose ? <div className="mt-4 max-w-xl text-sm leading-7 text-white/90 sm:text-base"><RichText value={prose} /></div> : null}
          {lines.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {lines.map((line, index) => (
                <a
                  key={`${line.label}-${line.number}-${index}`}
                  href={`tel:${line.number.replace(/[^\d+]/g, "")}`}
                  className="rounded-full border border-[#E5BD65]/70 px-3 py-1.5 text-sm text-white"
                >
                  <span className="font-semibold text-[#E5BD65]">{line.label}</span> {line.number}
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <div className="rounded-[24px] bg-[#FFF5E3] p-5 text-[#30002F] sm:p-6">
          <h3 className="font-display text-[1.55rem] font-bold leading-none tracking-tight">{formTitle}</h3>
          <p className="mt-2 text-sm leading-6 text-[#30002F]/75">{formText}</p>
          <div className="mt-4">
            <EnquiryForm emailTo={emailTo} tone="plain" id="admission-enquiry" initialType="Admissions" schools={schools.map((school) => school.name)} labels={labels} />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function News({
  homeLead,
  homeAccent,
  items,
}: {
  homeLead: string;
  homeAccent: string;
  items: { slug: string; title: string; image: string }[];
}) {
  return (
    <section id="news" className="relative z-40 scroll-mt-24 bg-white py-14">
      <Container>
        <div className="rounded-[28px] border border-maroon/30 px-4 py-10 sm:px-8">
          <h2 className="text-center text-[1.7rem] font-bold leading-tight tracking-tight text-ink sm:text-5xl">
            {homeLead} <span className="text-maroon">{homeAccent}</span>
          </h2>
          <GoldBar align="center" className="mt-4" />
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-8">
            {items.map((item) => (
              <Link key={item.slug} href={`/insights/${item.slug}`} className="group text-center">
                <div className="relative">
                  <div className="relative h-32 overflow-hidden rounded-[22px] bg-mist sm:h-44">
                    <Image src={item.image} alt="" fill sizes="240px" className="photo-fit photo-fit-desk" />
                  </div>
                  <span className="absolute -bottom-4 right-3 grid h-10 w-10 place-items-center rounded-full bg-gold text-maroon shadow-card">
                    <ArrowIcon />
                  </span>
                </div>
                <h3 className="mt-7 text-sm font-medium leading-5 text-ink group-hover:text-maroon">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
