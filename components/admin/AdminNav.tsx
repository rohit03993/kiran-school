"use client";

import Link from "next/link";
import { useState } from "react";
import { adminGuide } from "@/lib/admin-guide";
import { Logo } from "@/components/ui";
import { SignOut } from "./SignOut";

function navClass(active: boolean) {
  return active
    ? "flex items-center justify-between gap-2 rounded-2xl bg-white px-3 py-2.5 text-sm font-semibold text-maroon shadow-sm"
    : "flex items-center justify-between gap-2 rounded-2xl px-3 py-2.5 text-sm text-white/85 hover:bg-white/10";
}

function isActive(pathname: string, href: string) {
  if (href === "/admin/menu") return pathname === "/admin/menu" || pathname.startsWith("/admin/menu?");
  if (href === "/admin/pages") return pathname === "/admin/pages" || pathname.startsWith("/admin/pages/");
  if (href === "/admin/schools") return pathname === "/admin/schools" || pathname.startsWith("/admin/schools?");
  if (href === "/admin/home") return pathname === "/admin/home" || pathname.startsWith("/admin/home?");
  return pathname === href;
}

export function AdminNav({
  pathname,
  leads = 0,
  logo = "/logo.png",
}: {
  pathname: string;
  leads?: number;
  logo?: string;
}) {
  const [open, setOpen] = useState(false);

  const links = (
    <>
      <Link href="/admin" className={navClass(pathname === "/admin")} onClick={() => setOpen(false)}>
        Home
      </Link>
      {adminGuide.map((group) => (
        <div key={group.title} className="mt-5">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5BD65]">{group.title}</p>
          {group.steps.map((step) => (
            <Link key={step.href} href={step.href} className={navClass(isActive(pathname, step.href))} onClick={() => setOpen(false)}>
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
    </>
  );

  return (
    <>
      <div className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-white/10 bg-[#2A041F] px-4 py-3 text-white lg:hidden">
        <Link href="/admin" className="flex items-center gap-3" aria-label="Admin home">
          <Logo src={logo} className="h-10 w-10 rounded-full object-cover ring-2 ring-[#E5BD65]" />
          <span>
            <span className="block text-sm font-semibold leading-tight">Admin</span>
            <span className="block text-[11px] text-white/60">Saujiyans Group</span>
          </span>
        </Link>
        <button
          type="button"
          className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-maroon"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div className="bg-[#2A041F] px-3 pb-4 text-white lg:hidden">
          <nav className="space-y-0.5">{links}</nav>
          <div className="mt-3 space-y-0.5 border-t border-white/10 pt-3">
            <Link href="/" className={navClass(false)} onClick={() => setOpen(false)}>
              View website
            </Link>
            <SignOut className="block w-full rounded-2xl px-3 py-2.5 text-left text-sm font-semibold text-[#E5BD65] hover:bg-white/10" />
          </div>
        </div>
      ) : null}

      <aside className="hidden bg-[#2A041F] text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="h-1 bg-gradient-to-r from-[#8C6418] via-[#E5BD65] to-[#8C6418]" />
        <Link href="/admin" className="flex items-center gap-3 px-5 py-5" aria-label="Admin home">
          <Logo src={logo} className="h-11 w-11 rounded-full object-cover ring-2 ring-[#E5BD65]" />
          <span>
            <span className="block text-sm font-semibold leading-tight">Admin</span>
            <span className="block text-[11px] text-white/60">Saujiyans Group</span>
          </span>
        </Link>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">{links}</nav>
        <div className="space-y-0.5 border-t border-white/10 px-3 py-3">
          <Link href="/" className={navClass(false)}>
            View website
          </Link>
          <SignOut className="block w-full rounded-2xl px-3 py-2.5 text-left text-sm font-semibold text-[#E5BD65] hover:bg-white/10" />
        </div>
      </aside>
    </>
  );
}
