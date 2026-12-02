import Link from "next/link";
import { adminSections } from "@/lib/admin-sections";
import { Logo } from "@/components/ui";
import { SignOut } from "./SignOut";

function navClass(active: boolean) {
  return active
    ? "block whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-semibold text-maroon"
    : "block whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-white/90 hover:bg-white/10";
}

export function AdminShell({
  children,
  dbReady,
  pathname,
}: {
  children: React.ReactNode;
  dbReady: boolean;
  pathname: string;
}) {
  const groups = ["Home page", "Other pages"] as const;

  return (
    <div className="min-h-screen bg-mist lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="bg-maroon text-white">
        <div className="flex items-center justify-between px-5 py-5">
          <Link href="/" aria-label="View the public website">
            <Logo />
          </Link>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:block lg:px-3 lg:pb-8">
          <Link href="/admin" className={navClass(pathname === "/admin")}>
            Start here
          </Link>
          {groups.map((group) => (
            <div key={group} className="contents lg:mt-4 lg:block">
              <p className="hidden px-4 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5BD65] lg:block">{group}</p>
              {adminSections
                .filter((section) => section.group === group)
                .map((section) => (
                  <Link key={section.key} href={`/admin/${section.key}`} className={navClass(pathname === `/admin/${section.key}`)}>
                    {section.label}
                  </Link>
                ))}
            </div>
          ))}
          <div className="lg:mt-4">
            <p className="hidden px-4 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5BD65] lg:block">Messages</p>
            <Link href="/admin/enquiries" className={navClass(pathname === "/admin/enquiries")}>
              Enquiries
            </Link>
          </div>
        </nav>
      </aside>
      <div>
        <div className="flex items-center justify-between border-b border-black/5 bg-white px-5 py-4 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-maroon">Admin</p>
          <SignOut />
        </div>
        {!dbReady ? (
          <p className="mx-5 mt-5 rounded-2xl bg-gold px-4 py-3 text-sm font-medium text-maroon sm:mx-8">
            The database is not ready. In the project folder, run npm install, then npm run db:setup, then restart the site.
          </p>
        ) : null}
        <div className="px-5 py-8 sm:px-8">{children}</div>
      </div>
    </div>
  );
}

