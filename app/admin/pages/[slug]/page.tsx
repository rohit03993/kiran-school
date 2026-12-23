import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageWords } from "@/components/admin/PageWords";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Edit page", robots: { index: false, follow: false } };

export default async function EditMenuPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ menu?: string; back?: string }>;
}) {
  const { slug } = await params;
  const { menu, back } = await searchParams;
  const { site } = await getSite();
  const index = site.pages.items.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const page = site.pages.items[index];
  const backHref = back?.startsWith("/admin/") ? back : menu ? `/admin/menu?part=purple&item=${menu}` : "/admin/pages";

  return (
    <div className="mx-auto max-w-3xl">
      <Link href={backHref} className="text-sm font-semibold text-maroon">
        {backHref.startsWith("/admin/menu") ? "← Back to the menu" : "← All pages"}
      </Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-maroon">{page.title}</h1>
      <p className="mt-2 text-ink/70">Change the photos first, then the words. Press Save when you finish.</p>
      <a className="mt-3 inline-flex text-sm font-semibold text-maroon underline" href={`/info/${page.slug}`} target="_blank" rel="noreferrer">
        See this page on the website
      </a>
      <div className="mt-6">
        <PageWords items={site.pages.items} index={index} />
      </div>
    </div>
  );
}
