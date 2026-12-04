import Link from "next/link";
import { adminGuide } from "@/lib/admin-guide";
import { Logo } from "@/components/ui";
import { SignOut } from "./SignOut";

function navClass(active: boolean) {
  return active
    ? "block rounded-xl bg-white px-3 py-1.5 text-sm font-semibold text-maroon"
    : "block rounded-xl px-3 py-1.5 text-sm text-white/90 hover:bg-white/10";
}

function isActive(pathname: string, href: string) {
  if (href === "/admin/menu") return pathname === "/admin/menu" || pathname.startsWith("/admin/pages/");
  return pathname === href;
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
  const onMenuPage = pathname.startsWith("/admin/pages/");
  const backHref = "/admin";
  const backLabel = "← All sections";

  return (
    <div className="min-h-screen bg-mist lg:grid lg:grid-cols-[220px_1fr]">
      <aside className="bg-maroon text-white lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <div className="px-4 py-3">
          <Link href="/admin" aria-label="Edit the website">
            <Logo className="h-11 w-11 rounded-full object-cover" />
          </Link>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-3 pb-3 lg:block lg:space-y-0.5 lg:px-3 lg:pb-4">
          <Link href="/admin" className={navClass(pathname === "/admin")}>
            All sections
          </Link>
          {adminGuide.map((group) => (
            <div key={group.title} className="contents lg:mt-3 lg:block">
              <p className="hidden px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E5BD65] lg:block">{group.title}</p>
              {group.steps.map((step) => (
                <Link key={step.href} href={step.href} className={navClass(isActive(pathname, step.href))}>
                  {step.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="mt-2 lg:mt-3 lg:space-y-0.5 lg:border-t lg:border-white/15 lg:pt-3">
            <Link href="/" className={navClass(false)}>
              View website
            </Link>
            <SignOut className="block w-full rounded-2xl px-3 py-2 text-left text-sm font-semibold text-[#E5BD65] hover:bg-white/10" />
          </div>
        </nav>
      </aside>
      <div>
        {pathname !== "/admin" && !onMenuPage ? (
          <div className="border-b border-black/5 bg-white px-5 py-3 sm:px-8">
            <Link href={backHref} className="text-sm font-semibold text-maroon">
              {backLabel}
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
