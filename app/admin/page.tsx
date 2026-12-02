import type { Metadata } from "next";
import Link from "next/link";
import { adminSections } from "@/lib/admin-sections";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

const groups = ["Home page", "Other pages"] as const;

export default function AdminHomePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-maroon">Edit the website</h1>
      <p className="mt-2 max-w-2xl text-ink/70">
        Open the part you want to change. Edit the words or the photo, then press Save. Refresh the public page to see it.
      </p>
      {groups.map((group) => (
        <section key={group} className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-maroon">{group}</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {adminSections
              .filter((section) => section.group === group)
              .map((section) => (
                <Link key={section.key} href={`/admin/${section.key}`} className="rounded-[24px] bg-white p-5 shadow-card hover:ring-2 hover:ring-gold">
                  <h3 className="text-xl font-semibold text-maroon">{section.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">{section.hint}</p>
                </Link>
              ))}
          </div>
        </section>
      ))}
      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-maroon">Messages</h2>
        <Link href="/admin/enquiries" className="mt-3 block max-w-md rounded-[24px] bg-maroon p-5 text-white">
          <h3 className="text-xl font-semibold text-gold">Enquiries</h3>
          <p className="mt-2 text-sm leading-6 text-white/80">Forms sent from Admissions and the contact page.</p>
        </Link>
      </section>
    </div>
  );
}
