"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { School } from "@/lib/data";
import { RichText } from "./RichText";
import { ArrowIcon, GoldBar } from "./ui";

export function SchoolStrip({
  schools,
  title,
  text,
}: {
  schools: School[];
  title: string;
  text: string;
}) {
  const [index, setIndex] = useState(0);
  const count = schools.length;
  const visible = count === 0 ? [] : [schools[index % count], schools[(index + 1) % count]].filter(
    (school, itemIndex, list) => list.findIndex((item) => item.slug === school.slug) === itemIndex,
  );

  function move(direction: number) {
    setIndex((current) => (count === 0 ? 0 : (current + direction + count) % count));
  }

  return (
    <section id="campuses" className="relative z-40 scroll-mt-24 bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-5 pb-6 sm:px-8 lg:pb-8">
        <h2 className="text-center text-[2rem] font-bold tracking-tight text-maroon sm:text-left sm:text-5xl">{title}</h2>
        <GoldBar className="mx-auto mt-4 sm:mx-0" />
        <div className="mt-4 max-w-xl text-center text-ink/70 sm:text-left"><RichText value={text} /></div>
      </div>
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-4 px-5 sm:px-8 md:grid-cols-2">
        {visible.map((school, itemIndex) => (
          <Link
            key={school.slug}
            href={`/schools/${school.slug}`}
            className={`group relative overflow-hidden rounded-[28px] bg-[#1A120C] ${itemIndex === 1 ? "hidden aspect-[4/3] md:block md:aspect-auto md:h-[520px]" : "aspect-[4/3] md:aspect-auto md:h-[520px]"}`}
          >
            <Image src={school.image} alt={school.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-center transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A041F] via-[#2A041F]/75 to-transparent px-5 pb-5 pt-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5BD65]">
                {school.board} · {school.city}
              </p>
              <h3 className="mt-1 max-w-[16rem] text-lg font-bold leading-tight text-white sm:max-w-md sm:text-2xl">{school.name}</h3>
            </div>
            <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[#E5BD65] text-[#30002F]" aria-hidden="true">
              <ArrowIcon className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-4 text-maroon">
        <button
          type="button"
          aria-label="Previous school"
          onClick={() => move(-1)}
          className="grid h-11 w-11 place-items-center rounded-full bg-gold text-xl text-maroon"
        >
          ‹
        </button>
        <p className="min-w-16 text-center text-lg">
          {count === 0 ? 0 : (index % count) + 1} <span className="text-maroon/50">/ {count}</span>
        </p>
        <button
          type="button"
          aria-label="Next school"
          onClick={() => move(1)}
          className="grid h-11 w-11 place-items-center rounded-full bg-gold text-xl text-maroon"
        >
          ›
        </button>
      </div>
    </section>
  );
}
