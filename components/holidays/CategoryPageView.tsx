"use client";

/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Link from "next/link";
import { Bebas_Neue } from "next/font/google";
import { groupByCountry, type HolidayCategory } from "@/data/holidays";
import DestinationCard from "./DestinationCard";
import EnquiryModal from "./EnquiryModal";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], display: "swap" });

export default function CategoryPageView({ category }: { category: HolidayCategory }) {
  const [enquiry, setEnquiry] = useState<string | null>(null);
  const groups = category.groupByCountry
    ? groupByCountry(category.destinations)
    : [{ country: "", destinations: category.destinations }];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Banner */}
      <header className="relative h-[55svh] min-h-[380px] w-full overflow-hidden" style={{ background: category.fallback }}>
        <img
          src={category.image}
          alt=""
          decoding="async"
          fetchPriority="high"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.85) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1280px] px-4 pb-10 md:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/#holidays" className="hover:text-white">Holidays</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-white">{category.title}</li>
            </ol>
          </nav>
          <h1 className={`${bebas.className} text-5xl uppercase tracking-wide sm:text-7xl`}>
            {category.title}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
            {category.intro}
          </p>
        </div>
      </header>

      {/* Destinations */}
      <section className="mx-auto max-w-[1280px] space-y-12 px-4 py-14 md:px-8 md:py-20">
        {groups.map((g) => (
          <div key={g.country || "all"}>
            {g.country && (
              <div className="mb-6 flex items-center gap-4">
                <h2 className={`${bebas.className} text-3xl uppercase tracking-wide`}>{g.country}</h2>
                <span className="h-px flex-1 bg-white/20" />
              </div>
            )}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {g.destinations.map((d) => (
                <DestinationCard key={d.slug} destination={d} onEnquire={setEnquiry} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {enquiry && <EnquiryModal destination={enquiry} onClose={() => setEnquiry(null)} />}
    </main>
  );
}