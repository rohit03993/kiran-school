import type { Metadata } from "next";
import Link from "next/link";
import { adminGuide } from "@/lib/admin-guide";
import { leadTone, leadWhen, readLead } from "@/lib/lead-view";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminHomePage() {
  const settings = adminGuide.find((group) => group.title === "Settings");
  const home = adminGuide.find((group) => group.title === "Home page");
  const other = adminGuide.find((group) => group.title === "Menu and other pages");
  let leads: { id: number; name: string; type: string; message: string; createdAt: string }[] = [];
  let total = 0;
  try {
    total = await getPrisma().enquiry.count();
    const rows = await getPrisma().enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 3 });
    leads = rows.map((row) => ({ id: row.id, name: row.name, type: row.type, message: row.message, createdAt: row.createdAt.toISOString() }));
  } catch {
    leads = [];
  }

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-bold tracking-tight text-maroon">Admin</h1>
      <p className="mt-2 max-w-2xl text-ink/70">Choose a part of the website, or open a lead from a form.</p>

      <section className="mt-6 rounded-[28px] bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-maroon">Latest leads</h2>
            <p className="mt-1 text-sm text-ink/60">{total === 0 ? "No forms yet." : `${total} form${total === 1 ? "" : "s"} from parents.`}</p>
          </div>
          <Link href="/admin/enquiries" className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-maroon">
            Open all leads
          </Link>
        </div>
        {leads.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-mist px-4 py-4 text-sm text-ink/70">When a parent fills the form on the website, the name, class, school, and phone appear here.</p>
        ) : (
          <ul className="mt-4 divide-y divide-black/5">
            {leads.map((lead) => {
              const detail = readLead(lead.message);
              const school = detail.fields.find((field) => field.label === "School")?.value;
              const phone = detail.fields.find((field) => /phone|mobile/i.test(field.label))?.value;
              return (
                <li key={lead.id} className="flex flex-wrap items-center gap-3 py-3">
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

      {settings ? (
        <section className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-maroon">Settings</h2>
          <ul className="mt-3 overflow-hidden rounded-[28px] bg-white shadow-card">
            {settings.steps.map((step) => (
              <li key={step.href}>
                <Link href={step.href} className="block px-4 py-4 hover:bg-[#FFF8EA]">
                  <span className="flex items-center gap-3">
                    <span className="text-lg font-semibold text-maroon">{step.label}</span>
                    <span className="ml-auto text-xl leading-none text-maroon/40" aria-hidden>
                      ›
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-ink/60">{step.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-maroon">Home page</h2>
          <ol className="mt-3 overflow-hidden rounded-[28px] bg-white shadow-card">
            {home?.steps.map((step, index) => (
              <li key={step.href} className="border-t border-black/5 first:border-t-0">
                <Link href={step.href} className="block px-4 py-4 hover:bg-[#FFF8EA]">
                  <span className="flex items-center gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#FFF6DE] text-sm font-bold text-maroon">{index + 1}</span>
                    <span className="text-lg font-semibold text-maroon">{step.label}</span>
                    <span className="ml-auto text-xl leading-none text-maroon/40" aria-hidden>
                      ›
                    </span>
                  </span>
                  <span className="mt-1 block pl-12 text-sm text-ink/60">{step.note}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-maroon">Menu and office</h2>
          <ul className="mt-3 overflow-hidden rounded-[28px] bg-white shadow-card">
            {other?.steps.map((step) => (
              <li key={step.href} className="border-t border-black/5 first:border-t-0">
                <Link href={step.href} className="block px-4 py-4 hover:bg-[#FFF8EA]">
                  <span className="flex items-center gap-3">
                    <span className="text-lg font-semibold text-maroon">{step.label}</span>
                    <span className="ml-auto text-xl leading-none text-maroon/40" aria-hidden>
                      ›
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-ink/60">{step.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
