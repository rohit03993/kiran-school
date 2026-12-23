import Link from "next/link";
import { AdminNav } from "./AdminNav";

export function AdminShell({
  children,
  dbReady,
  pathname,
  leads = 0,
  logo = "/logo.png",
}: {
  children: React.ReactNode;
  dbReady: boolean;
  pathname: string;
  leads?: number;
  logo?: string;
}) {
  const onInnerPage = pathname !== "/admin";

  return (
    <div className="min-h-screen bg-[#F4EEF6] lg:grid lg:grid-cols-[272px_1fr]">
      <AdminNav pathname={pathname} leads={leads} logo={logo} />
      <div className="min-w-0">
        {onInnerPage ? (
          <div className="border-b border-black/5 bg-white/80 px-5 py-3 backdrop-blur sm:px-8">
            <Link href="/admin" className="text-sm font-semibold text-maroon">
              ← Admin home
            </Link>
          </div>
        ) : null}
        {!dbReady ? (
          <p className="mx-5 mt-5 rounded-2xl bg-gold px-4 py-3 text-sm font-medium text-maroon sm:mx-8">
            The database is not ready. In the project folder, run npm install, then npm run db:setup, then restart the site.
          </p>
        ) : null}
        <div className="px-5 py-7 sm:px-8">{children}</div>
      </div>
    </div>
  );
}
