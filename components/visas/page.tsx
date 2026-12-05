import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import VisaGrid from "@/components/visas/VisaGrid";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Global Visas | Seven Sky Travels",
  description:
    "Explore international visa destinations with convenient visa assistance from Dubai.",
};

export default function VisasPage() {
  return (
    <main className="min-h-screen bg-black px-4 pb-24 pt-32 text-white md:px-8 md:pt-40">
      <div className="mx-auto max-w-[1280px]">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mx-auto mb-4 h-[2px] w-8 bg-[#f5a623]" />
          <h1 className={`${bebas.className} text-5xl uppercase tracking-wide sm:text-6xl`}>
            Global Visas
          </h1>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f5a623]">
            Fast Track Visa Destinations
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
            Explore international visa destinations with convenient visa assistance from Dubai.
          </p>
        </div>
        <VisaGrid />
      </div>
    </main>
  );
}