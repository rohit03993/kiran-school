import type { Metadata } from "next";
import { EnquiryList } from "@/components/admin/EnquiryList";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Leads", robots: { index: false, follow: false } };

export default async function EnquiriesPage() {
  let items: { id: number; name: string; email: string; type: string; message: string; createdAt: string }[] = [];
  let failed = false;
  try {
    const rows = await getPrisma().enquiry.findMany({ orderBy: { createdAt: "desc" } });
    items = rows.map((row) => ({ ...row, createdAt: row.createdAt.toISOString() }));
  } catch {
    failed = true;
  }
  return (
    <div className="mx-auto max-w-5xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-maroon/55">Daily work</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-maroon">Leads</h1>
      <p className="mt-2 max-w-2xl text-ink/70">These are the forms parents send from the home page and the contact page. Each detail is on its own line: name, phone, email, school, and the rest. Delete removes it from this list only.</p>
      {failed ? <p className="mt-6 text-sm font-medium text-maroon">The database is not ready yet.</p> : <EnquiryList initial={items} />}
    </div>
  );
}
