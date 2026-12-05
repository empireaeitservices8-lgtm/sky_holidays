"use client";

import Link from "next/link";
import { Bebas_Neue } from "next/font/google";
import { useReveal } from "./holidays/useReveal";
import VisaGrid from "./visas/VisaGrid";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], display: "swap" });
const ACCENT = "#f5a623";

export default function PopularVisasSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="popular-visas"
      className="bg-[#f4efe6] px-4 py-20 text-neutral-900 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1280px]">
        <div
          ref={ref}
          className={`mx-auto mb-12 max-w-2xl text-center transition-all duration-700 motion-reduce:transition-none ${
            visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div className="mx-auto mb-4 h-[2px] w-8" style={{ background: ACCENT }} />
          <h2 className={`${bebas.className} text-5xl uppercase tracking-wide sm:text-6xl`}>
            Popular Visas
          </h2>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#b36b00]">
            Fast Track Visa Destinations
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Explore international visa destinations with convenient visa assistance from Dubai.
          </p>
        </div>

        <VisaGrid />

        {/* <div className="mt-12 text-center">
          <Link
            href="/visas"
            className="group inline-flex items-center gap-2 rounded-full border border-neutral-900 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition hover:bg-neutral-900 hover:text-white"
          >
            View All Visas
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            >
              →
            </span>
          </Link>
        </div> */}
      </div>
    </section>
  );
}