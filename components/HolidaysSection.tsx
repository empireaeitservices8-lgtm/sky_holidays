"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { Bebas_Neue } from "next/font/google";
import { holidayCategories } from "@/data/holidays";
import { useReveal } from "./holidays/useReveal";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], display: "swap" });
const ACCENT = "#f5a623";

/* Desktop placement: Wildlife is tall and prominent on the left */
const desktopPlacement: Record<string, string> = {
  "wildlife-safari": "lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1",
  beaches: "lg:col-span-4 lg:col-start-6 lg:row-start-1",
  mountains: "lg:col-span-3 lg:col-start-10 lg:row-start-1",
  "iconic-cities": "lg:col-span-4 lg:col-start-6 lg:row-start-2",
  countryside: "lg:col-span-3 lg:col-start-10 lg:row-start-2",
};

export default function HolidaysSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="holidays" className="bg-black px-4 py-20 text-white md:px-8 md:py-28">
      <div ref={ref} className="mx-auto max-w-[1280px]">
        <div
          className={`mx-auto mb-12 max-w-2xl text-center transition-all duration-700 motion-reduce:transition-none ${
            visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div className="mx-auto mb-4 h-[2px] w-8" style={{ background: ACCENT }} />
          <h2 className={`${bebas.className} text-5xl uppercase tracking-wide sm:text-6xl`}>
            Holidays
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
            Discover extraordinary destinations and create unforgettable travel experiences.
          </p>
        </div>

        {/* Fixed row heights on desktop so the cards can never collapse */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[300px_300px] lg:gap-5">
          {holidayCategories.map((c, i) => {
            const wide = c.slug === "wildlife-safari";
            return (
              <Link
                key={c.slug}
                href={`/holidays/${c.slug}`}
                aria-label={`Explore ${c.title}`}
                className={`group relative block h-[300px] overflow-hidden rounded-2xl border border-white/10 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.8)] transition-all duration-700 motion-reduce:transition-none sm:h-[320px] lg:h-auto ${
                  wide ? "sm:col-span-2" : ""
                } ${desktopPlacement[c.slug] ?? ""} ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}
                style={{
                  background: c.fallback,
                  transitionDelay: visible ? `${150 + i * 90}ms` : "0ms",
                }}
              >
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.85) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 lg:p-6">
                  <div>
                    <span className="mb-2 block h-[2px] w-5 bg-white/90" />
                    <h3
                      className={`${bebas.className} uppercase tracking-wide ${
                        wide ? "text-4xl lg:text-5xl" : "text-3xl"
                      }`}
                    >
                      {c.title}
                    </h3>
                    <p className="mt-1 max-w-[260px] text-xs leading-relaxed text-white/70">
                      {c.subtitle}
                    </p>
                  </div>
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 text-lg transition-all duration-300 group-hover:bg-white group-hover:text-black motion-reduce:transition-none"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}