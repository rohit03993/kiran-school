import Link from "next/link";
import { adminGuide } from "@/lib/admin-guide";
import { Logo } from "@/components/ui";
import { SignOut } from "./SignOut";

function navClass(active: boolean) {
  return active
    ? "flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-maroon shadow-sm"
    : "flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-white/90 hover:bg-white/10";
}

function isActive(pathname: string, href: string) {
  if (href === "/admin/menu") return pathname === "/admin/menu" || pathname.startsWith("/admin/pages/");
  if (href === "/admin/home") return pathname === "/admin/home" || pathname.startsWith("/admin/home/");
  return pathname === href;
}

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
  const onMenuPage = pathname.startsWith("/admin/pages/");

  return (
    <div className="min-h-screen bg-mist lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="bg-[#30002F] text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <Link href="/admin" className="flex items-center gap-3 px-4 py-4" aria-label="Admin home">
          <Logo src={logo} className="h-11 w-11 rounded-full object-cover ring-2 ring-[#E5BD65]" />
          <span>
            <span className="block text-sm font-semibold leading-tight">Admin</span>
            <span className="block text-[11px] text-white/60">Saujiyans Group</span>
          </span>
        </Link>
        <nav className="flex flex-wrap gap-1 px-3 pb-3 lg:block lg:flex-1 lg:space-y-0.5 lg:overflow-y-auto lg:px-3 lg:pb-4">
          <Link href="/admin" className={navClass(pathname === "/admin")}>
            Home
          </Link>
          {adminGuide.map((group) => (
            <div key={group.title} className="contents lg:mt-4 lg:block">
              <p className="hidden px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5BD65] lg:block">{group.title}</p>
              {group.steps.map((step) => (
                <Link key={step.href} href={step.href} className={navClass(isActive(pathname, step.href))}>
                  <span>{step.label}</span>
                  {step.href === "/admin/enquiries" && leads > 0 ? (
                    <span className={`grid min-w-6 place-items-center rounded-full px-1.5 text-[11px] font-bold ${isActive(pathname, step.href) ? "bg-gold text-maroon" : "bg-[#E5BD65] text-[#30002F]"}`}>
                      {leads}
                    </span>
                  ) : null}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="mt-1 flex gap-1 px-3 pb-3 lg:mt-0 lg:block lg:space-y-0.5 lg:border-t lg:border-white/10 lg:px-3 lg:py-3">
          <Link href="/" className={navClass(false)}>
            View website
          </Link>
          <SignOut className="block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-[#E5BD65] hover:bg-white/10" />
        </div>
      </aside>
      <div className="min-w-0">
        {pathname !== "/admin" && !onMenuPage ? (
          <div className="border-b border-black/5 bg-white px-5 py-3 sm:px-8">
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
        <div className="px-5 py-6 sm:px-8">{children}</div>
      </div>
    </div>
  );
}
