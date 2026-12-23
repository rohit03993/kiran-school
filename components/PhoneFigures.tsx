"use client";

import type { BannerFigure } from "@/lib/site-menu";
import { CountFigure, useFigureCycle } from "./CountFigure";

const figureKinds = ["cal", "legacy", "students", "educators"] as const;

function FigureIcon({ kind }: { kind: (typeof figureKinds)[number] }) {
  const common = { viewBox: "0 0 24 24", className: "h-5 w-5", fill: "none", stroke: "currentColor", strokeWidth: 1.6, "aria-hidden": true } as const;
  if (kind === "cal") {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3.5v3M16 3.5v3M4 9h16" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "legacy") {
    return (
      <svg {...common}>
        <path d="M12 20v-8" strokeLinecap="round" />
        <path d="M12 13.5C9.2 12 7 9.4 7 6.6c2.4.2 4.1 1.8 5 3.6 1-1.8 2.6-3.4 5-3.6 0 2.8-2.2 5.4-5 6.9Z" strokeLinejoin="round" />
        <path d="M12 16.8c-2.4-.8-4.4-2.6-5.2-5 2.2.5 3.8 1.8 4.6 3.4 1-1.6 2.4-2.9 4.6-3.4-.8 2.4-2.8 4.2-5.2 5Z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "students") {
    return (
      <svg {...common}>
        <circle cx="9" cy="9" r="2.2" />
        <circle cx="16" cy="10" r="1.7" />
        <path d="M4.5 18c.8-2.4 2.4-3.5 4.5-3.5s3.7 1.1 4.5 3.5M13.5 14.8c1.2-.4 2.3 0 3.5 1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M3 10 12 6l9 4-9 4-9-4Z" strokeLinejoin="round" />
      <path d="M7 12v4c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5v-4" strokeLinecap="round" />
    </svg>
  );
}

export function PhoneFigures({ figures = [] }: { figures?: BannerFigure[] }) {
  const active = useFigureCycle(figures.length);
  if (!figures.length) return null;
  return (
    <section className="bg-[#FFF8EE] px-3 py-4 lg:hidden" aria-label="School figures">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
        {figures.map((stat, index) => {
          const on = active === index;
          return (
            <div
              key={`${stat.value}-${stat.label}-${index}`}
              className={`figure-card flex min-h-[92px] flex-col items-center justify-center rounded-[22px] border px-3 py-3 text-center ${
                on ? "is-on border-[#E5BD65] bg-[#30002F] text-[#F6E7C1]" : "border-[#E5BD65]/70 bg-white text-[#30002F]"
              }`}
            >
              <span className={`grid h-9 w-9 place-items-center rounded-full ${on ? "bg-[#E5BD65] text-[#30002F]" : "bg-[#FFF3D2] text-[#8C6418]"}`}>
                <FigureIcon kind={stat.kind && figureKinds.includes(stat.kind) ? stat.kind : figureKinds[index % figureKinds.length]} />
              </span>
              <CountFigure value={stat.value} className="mt-2 font-display text-[22px] font-bold leading-none" />
              <span className={`mt-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] ${on ? "text-[#E5BD65]" : "text-[#8C6418]"}`}>
                {stat.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
