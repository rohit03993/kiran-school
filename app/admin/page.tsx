import type { Metadata } from "next";
import Link from "next/link";
import { adminGuide } from "@/lib/admin-guide";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminHomePage() {
  const [home, other] = adminGuide;

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-bold tracking-tight text-maroon">What do you want to change?</h1>
      <p className="mt-2 max-w-2xl text-ink/70">
        Open Home page to change every photo and line on the front page. The menu is a separate screen.
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="text-sm font-semibold text-maroon">Home page, from top to bottom</h2>
          <ol className="mt-3 overflow-hidden rounded-2xl bg-white shadow-card">
            {home.steps.map((step, index) => (
              <li key={step.href} className="border-t border-black/5 first:border-t-0">
                <Link href={step.href} className="block px-4 py-3.5 hover:bg-[#FFF8EA]">
                  <span className="flex items-center gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#FFF6DE] text-sm font-bold text-maroon">
                      {index + 1}
                    </span>
                    <span className="text-lg font-semibold text-maroon">{step.label}</span>
                    <span className="ml-auto text-xl leading-none text-maroon/40" aria-hidden>
                      ›
                    </span>
                  </span>
                  <span className="mt-1 block pl-12 text-sm text-ink/60">{step.note}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="text-sm font-semibold text-maroon">Menu and other pages</h2>
          <ul className="mt-3 overflow-hidden rounded-2xl bg-white shadow-card">
            {other.steps.map((step) => (
              <li key={step.href} className="border-t border-black/5 first:border-t-0">
                <Link href={step.href} className="flex items-center gap-4 px-4 py-3.5 hover:bg-[#FFF8EA]">
                  <span className="text-lg font-semibold text-maroon">{step.label}</span>
                  <span className="ml-auto text-xl leading-none text-maroon/40" aria-hidden>
                    ›
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
