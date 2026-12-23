import type { Metadata } from "next";
import Link from "next/link";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Pages", robots: { index: false, follow: false } };

export default async function AdminPagesPage() {
  const { site } = await getSite();

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-bold tracking-tight text-maroon">Pages</h1>
      <p className="mt-2 max-w-2xl text-ink/70">Open one page. Change the words, then upload or replace the photos. The first photo is the large picture at the top.</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {site.pages.items.map((page) => {
          const photo = page.photos?.[0]?.src;
          return (
            <li key={page.slug}>
              <Link href={`/admin/pages/${page.slug}`} className="flex overflow-hidden rounded-[28px] bg-white shadow-card hover:bg-[#FFF8EA]">
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} alt="" className="h-28 w-28 shrink-0 object-cover sm:h-32 sm:w-36" />
                ) : (
                  <span className="grid h-28 w-28 shrink-0 place-items-center bg-mist text-xs text-ink/40 sm:h-32 sm:w-36">No photo</span>
                )}
                <span className="flex min-w-0 flex-1 flex-col justify-center px-4 py-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-maroon/60">{page.kicker || "Page"}</span>
                  <span className="mt-1 text-lg font-bold text-maroon">{page.title}</span>
                  <span className="mt-1 text-sm font-semibold text-maroon">Edit words and photos ›</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
