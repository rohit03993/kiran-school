import type { Metadata } from "next";
import Link from "next/link";
import { adminEditHref } from "@/lib/admin-edit";
import { adminGuide } from "@/lib/admin-guide";
import { leadTone, leadWhen, readLead } from "@/lib/lead-view";
import { getPrisma } from "@/lib/prisma";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

const shortcuts = [
  { href: "/admin/enquiries", title: "Leads", note: "See the forms parents sent.", mark: "01" },
  { href: "/admin/schools", title: "Schools", note: "Open one school. Change the photo, logo, and words.", mark: "02" },
  { href: "/admin/pages", title: "Pages", note: "Edit CBSE, ICSE, State Board, Coaching, Hostel, and other pages.", mark: "03" },
  { href: "/admin/home", title: "Home page", note: "Banner, film, numbers, leaders, toppers, and news.", mark: "04" },
];

export default async function AdminHomePage() {
  let leads: { id: number; name: string; type: string; message: string; createdAt: string }[] = [];
  let total = 0;
  try {
    total = await getPrisma().enquiry.count();
    const rows = await getPrisma().enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 4 });
    leads = rows.map((row) => ({ id: row.id, name: row.name, type: row.type, message: row.message, createdAt: row.createdAt.toISOString() }));
  } catch {
    leads = [];
  }

  const tools = adminGuide.flatMap((group) => group.steps).filter((step) => !shortcuts.some((item) => item.href === step.href));
  const { site } = await getSite();
  const topPages = site.menu.top
    .map((link) => ({ ...link, editHref: adminEditHref(link.href) }))
    .filter((link) => link.editHref);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-maroon/55">Office desk</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-maroon sm:text-4xl">Admin</h1>
          <p className="mt-2 max-w-2xl text-ink/70">Choose what you want to change. After you edit, press Save.</p>
        </div>
        <Link href="/" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-maroon shadow-card">
          View website
        </Link>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {shortcuts.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-[28px] bg-white p-5 shadow-card ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:ring-[#E5BD65]"
          >
            <span className="flex items-center justify-between gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#30002F] text-xs font-bold tracking-[0.12em] text-[#E5BD65]">
                {item.mark}
              </span>
              <span className="text-xl leading-none text-maroon/30 transition group-hover:text-maroon" aria-hidden>
                ›
              </span>
            </span>
            <span className="mt-5 block text-xl font-bold text-maroon">{item.title}</span>
            <span className="mt-2 block text-sm leading-6 text-ink/60">{item.note}</span>
          </Link>
        ))}
      </div>

      <section className="mt-6">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-maroon">Top bar pages</h2>
        <p className="mt-1 text-sm text-ink/60">These are the links above the purple menu: CBSE, ICSE, State Board, Coaching, Hostel, Skill Development, and Sports.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {topPages.map((link) => (
            <Link key={link.href} href={link.editHref} className="rounded-[24px] bg-white px-4 py-4 shadow-card ring-1 ring-black/5 hover:ring-[#E5BD65]">
              <span className="block text-base font-semibold text-maroon">{link.label}</span>
              <span className="mt-1 block text-sm text-ink/60">Edit this page</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-6 overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-black/5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/5 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-maroon">Latest leads</h2>
            <p className="mt-1 text-sm text-ink/60">{total === 0 ? "No forms yet." : `${total} form${total === 1 ? "" : "s"} from parents.`}</p>
          </div>
          <Link href="/admin/enquiries" className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-maroon">
            Open all leads
          </Link>
        </div>
        {leads.length === 0 ? (
          <p className="px-5 py-6 text-sm text-ink/70 sm:px-6">When a parent fills the form on the website, the name, class, school, and phone appear here.</p>
        ) : (
          <ul>
            {leads.map((lead) => {
              const detail = readLead(lead.message);
              const school = detail.fields.find((field) => field.label === "School")?.value;
              const phone = detail.fields.find((field) => /phone|mobile/i.test(field.label))?.value;
              return (
                <li key={lead.id} className="flex flex-wrap items-center gap-3 border-t border-black/5 px-5 py-4 first:border-t-0 sm:px-6">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${leadTone(lead.type)}`}>{lead.type}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink">{lead.name}</span>
                    {school || phone ? <span className="block text-sm text-ink/60">{[school, phone].filter(Boolean).join(" · ")}</span> : null}
                  </span>
                  <span className="text-xs text-ink/45">{leadWhen(lead.createdAt)}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-maroon">More tools</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {tools.map((step) => (
            <Link key={step.href} href={step.href} className="rounded-[24px] bg-white px-4 py-4 shadow-card ring-1 ring-black/5 hover:ring-[#E5BD65]">
              <span className="flex items-center gap-3">
                <span className="text-base font-semibold text-maroon">{step.label}</span>
                <span className="ml-auto text-lg leading-none text-maroon/35" aria-hidden>
                  ›
                </span>
              </span>
              <span className="mt-1 block text-sm leading-6 text-ink/60">{step.note}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
