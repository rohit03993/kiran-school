import type { Metadata } from "next";
import Link from "next/link";
import { adminEditHref } from "@/lib/admin-edit";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Pages", robots: { index: false, follow: false } };

export default async function AdminPagesPage() {
  const { site } = await getSite();
  const topPages = site.menu.top
    .map((link) => ({ ...link, editHref: adminEditHref(link.href) }))
    .filter((link) => link.editHref);

  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-maroon/55">Daily work</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-maroon">Pages</h1>
      <p className="mt-2 max-w-2xl text-ink/70">Open one page. Change the words, then upload or replace the photos. The first photo is the large picture at the top.</p>

      <section className="mt-6">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-maroon">Top bar pages</h2>
        <p className="mt-1 text-sm text-ink/60">CBSE, ICSE, and State Board open the school editor. Coaching, Hostel, Skill Development, and Sports open the page editor.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {topPages.map((link) => (
            <Link key={link.href} href={link.editHref} className="rounded-[24px] bg-white px-4 py-4 shadow-card ring-1 ring-black/5 hover:ring-[#E5BD65]">
              <span className="block text-base font-semibold text-maroon">{link.label}</span>
              <span className="mt-1 block text-sm text-ink/60">Edit this page</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-maroon">All menu pages</h2>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {site.pages.items.map((page) => {
            const photo = page.photos?.[0]?.src;
            return (
              <li key={page.slug}>
                <Link href={`/admin/pages/${page.slug}`} className="block overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-black/5 hover:ring-[#E5BD65]">
                  {photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo} alt="" className="h-36 w-full object-cover" />
                  ) : (
                    <span className="grid h-36 w-full place-items-center bg-mist text-sm text-ink/40">No photo</span>
                  )}
                  <span className="block px-5 py-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-maroon/60">{page.kicker || "Page"}</span>
                    <span className="mt-1 block text-lg font-bold text-maroon">{page.title}</span>
                    <span className="mt-3 inline-flex rounded-full bg-[#FFF6DE] px-3 py-1.5 text-sm font-semibold text-maroon">Edit words and photos</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
