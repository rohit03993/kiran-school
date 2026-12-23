"use client";

import Image from "next/image";
import { useState } from "react";
import type { Stat } from "@/lib/data";
import { RichText } from "./RichText";
import { ArrowIcon } from "./ui";

export function StatCard({ stat }: { stat: Stat }) {
  const [open, setOpen] = useState(false);
  const front =
    stat.tone === "gold" ? "bg-gold text-maroon" : stat.tone === "photo" ? "bg-white text-maroon" : "bg-maroon text-white";
  const arrow =
    stat.tone === "gold" ? "bg-maroon text-gold" : "bg-white text-maroon";
  const points = (stat.points ?? []).map(String).filter((point) => point.trim());

  return (
    <button
      type="button"
      className={`stat-flip block w-full cursor-pointer text-left ${open ? "is-open" : ""}`}
      aria-expanded={open}
      aria-label={`${stat.value} ${stat.label}`}
      onClick={() => setOpen((value) => !value)}
    >
      <div className="stat-flip-inner">
        <div className={`stat-face ${front}`}>
          {stat.image ? (
            <Image
              src={stat.image}
              alt={stat.imageAlt ?? ""}
              fill
              sizes="(min-width: 1280px) 280px, 50vw"
              className={`photo-fit photo-fit-desk ${stat.tone === "maroon" ? "object-bottom" : "object-center"}`}
            />
          ) : null}
          {stat.tone === "photo" ? (
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/90 to-transparent lg:h-40" />
          ) : null}
          {stat.tone === "gold" && stat.image ? (
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-gold via-gold/90 to-transparent lg:h-40" />
          ) : null}
          {stat.tone === "maroon" && stat.image ? (
            <div className="absolute inset-0 bg-gradient-to-b from-maroon via-maroon/45 to-maroon/10" />
          ) : null}
          <div className="relative z-10 p-4 lg:p-6">
            <p className="text-[1.45rem] font-bold leading-none tracking-tight lg:text-5xl">{stat.value}</p>
            <p className="mt-1 text-sm font-medium lg:text-2xl">{stat.label}</p>
          </div>
          <span className={`absolute bottom-3 right-3 z-10 grid h-8 w-8 place-items-center rounded-full shadow-sm lg:bottom-5 lg:right-5 lg:h-10 lg:w-10 ${arrow}`}>
            <ArrowIcon className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
          </span>
        </div>

        <div className="stat-face stat-back">
          {points.length ? (
            <div className="flex h-full flex-col bg-maroon text-white">
              {stat.image ? (
                <div className="relative hidden h-[42%] shrink-0 lg:block">
                  <Image
                    src={stat.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 280px, 50vw"
                    className="photo-fit photo-fit-desk object-[center_28%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/20 to-transparent" />
                </div>
              ) : null}
              <div className="flex min-h-0 flex-1 flex-col px-4 py-4 lg:px-6 lg:pb-6 lg:pt-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">In the group</p>
                <ul className="mt-3 flex flex-1 flex-col justify-center">
                  {points.map((point, index) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 border-b border-white/15 py-2 last:border-0 lg:py-2.5"
                    >
                      <span className="w-6 text-sm font-semibold tabular-nums text-gold">0{index + 1}</span>
                      <span className="text-lg font-semibold leading-none lg:text-2xl">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="hidden text-sm leading-5 text-white/85 lg:block"><RichText value={stat.back} /></div>
              </div>
            </div>
          ) : (
            <>
              {stat.image ? (
                <Image
                  src={stat.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 280px, 50vw"
                  className="photo-fit photo-fit-desk"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/55 to-maroon/15" />
              <div className="relative z-10 flex h-full flex-col justify-end p-4 lg:p-6">
                <span className="mb-2 h-0.5 w-8 bg-gold lg:mb-3 lg:w-10" />
                <div className="text-sm font-medium leading-5 text-white lg:text-xl lg:leading-8"><RichText value={stat.back} /></div>
              </div>
            </>
          )}
        </div>
      </div>
    </button>
  );
}
