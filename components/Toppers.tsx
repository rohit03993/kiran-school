"use client";

import Image from "next/image";
import { useState } from "react";
import { topperGroups, topperSession, type TopperGroup } from "@/lib/toppers";
import { RichText } from "./RichText";
import { Container, GoldBar } from "./ui";

export function Toppers({
  heading = true,
  session = topperSession,
  place = "CBSE, Mainpuri",
  title = "Our toppers",
  text = "Students of Dr. Kiran Saujiya Sr. Sec. Edu. Academy. Names, marks, and photographs are saved on this website.",
  groups = topperGroups,
}: {
  heading?: boolean;
  session?: string;
  place?: string;
  title?: string;
  text?: string;
  groups?: TopperGroup[];
}) {
  const lists = groups.length ? groups : topperGroups;
  const [active, setActive] = useState(lists[0].id);
  const group = lists.find((item) => item.id === active) ?? lists[0];
  const marks = group.students.map((student) => Number(student.percent) || 0);
  const best = Math.max(0, ...marks);

  return (
    <section id="toppers" className="relative z-40 scroll-mt-[calc(var(--site-header)+1rem)] bg-[#FBF7F2] py-12 lg:py-16">
      <Container>
        {heading ? (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C6418]">
              Session {session} · {place}
            </p>
            <h2 className="mt-2 text-[1.85rem] font-bold leading-tight tracking-tight text-maroon sm:text-5xl">{title}</h2>
            <GoldBar className="mt-4" />
            <div className="mt-4 max-w-2xl text-sm leading-7 text-[#333333]/80 sm:text-base"><RichText value={text} /></div>
          </>
        ) : (
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#8C6418]">Session {session}</p>
        )}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]" role="tablist" aria-label="Topper classes">
          {lists.map((item) => {
            const selected = item.id === group.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(item.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  selected ? "border-[#30002F] bg-[#30002F] text-[#D4AF37]" : "border-[#D4AF37] bg-white text-[#30002F]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-[#333333]/70">
          {group.students.length} students · highest {best}%
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {group.students.map((student) => {
            const score = Number(student.percent) || 0;
            const highest = score === best && best > 0;
            return (
              <article
                key={`${student.name}-${student.section}-${student.photo}`}
                className={`overflow-hidden rounded-2xl border bg-white shadow-[0_6px_16px_rgba(48,0,47,0.06)] ${
                  highest ? "border-[#D4AF37]" : "border-[#E8DCC0]"
                }`}
              >
                <div className="relative aspect-square bg-[#F6EFE3]">
                  {student.photo ? (
                    <Image
                      src={student.photo}
                      alt={`${student.name}, ${student.section}`}
                      fill
                      sizes="(min-width: 1024px) 180px, 33vw"
                      className="object-cover object-top"
                    />
                  ) : null}
                  {highest ? (
                    <span className="absolute left-1 top-1 rounded-full bg-[#30002F] px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wide text-[#D4AF37]">
                      Highest
                    </span>
                  ) : null}
                </div>
                <div className="px-1.5 pb-2 pt-1.5 text-center">
                  <p className="font-display text-base font-bold leading-none text-[#5C1A72] sm:text-lg">{score}%</p>
                  <h3 className="mt-1 line-clamp-2 min-h-8 text-[11px] font-bold leading-4 text-[#30002F]">{student.name}</h3>
                  <p className="text-[10px] leading-4 text-[#333333]/70">{student.section}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
