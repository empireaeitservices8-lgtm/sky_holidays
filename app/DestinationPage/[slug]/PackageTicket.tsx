"use client";

import { useState } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import {
  BedDouble,
  Car,
  Check,
  Map as MapIcon,
  Ticket,
  UserRound,
  Utensils,
  X,
} from "lucide-react";
import type { HolidayPackage } from "../packages";

const heading = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const INITIAL_EXCLUDED_COUNT = 6;

function getIncludedIcon(item: string) {
  const lower = item.toLowerCase();
  if (lower.includes("accommodation") || lower.includes("night")) {
    return BedDouble;
  }
  if (lower.includes("transfer")) {
    return Car;
  }
  if (lower.includes("breakfast") || lower.includes("meal")) {
    return Utensils;
  }
  if (
    lower.includes("tour") ||
    lower.includes("drive") ||
    lower.includes("visit")
  ) {
    return MapIcon;
  }
  if (lower.includes("fee") || lower.includes("ticket")) {
    return Ticket;
  }
  if (lower.includes("guide")) {
    return UserRound;
  }
  return Check;
}

export default function PackageTicket({ pkg }: { pkg: HolidayPackage }) {
  const [showAllExcluded, setShowAllExcluded] = useState(false);

  const totalExcluded = pkg.excluded.length;
  const hiddenCount = Math.max(0, totalExcluded - INITIAL_EXCLUDED_COUNT);
  const visibleExcluded = showAllExcluded
    ? pkg.excluded
    : pkg.excluded.slice(0, INITIAL_EXCLUDED_COUNT);

  return (
    <article
      aria-label={`${pkg.title} inclusions and exclusions`}
      className={`${body.className} relative`}
    >
      {/* Responsive CSS masks for true semicircular cutouts (background shows through) */}
      <style>{`
        /* Mobile (< 768px): stacked layout with horizontal perforation & left/right notches */
        .ticket-body-main {
          -webkit-mask-image:
            radial-gradient(circle 14px at 0 100%, transparent 13.5px, #000 14px),
            radial-gradient(circle 14px at 100% 100%, transparent 13.5px, #000 14px);
          -webkit-mask-size: 50.5% 100%;
          -webkit-mask-position: left top, right top;
          -webkit-mask-repeat: no-repeat;
          mask-image:
            radial-gradient(circle 14px at 0 100%, transparent 13.5px, #000 14px),
            radial-gradient(circle 14px at 100% 100%, transparent 13.5px, #000 14px);
          mask-size: 50.5% 100%;
          mask-position: left top, right top;
          mask-repeat: no-repeat;
        }

        .ticket-body-stub {
          -webkit-mask-image:
            radial-gradient(circle 14px at 0 0, transparent 13.5px, #000 14px),
            radial-gradient(circle 14px at 100% 0, transparent 13.5px, #000 14px);
          -webkit-mask-size: 50.5% 100%;
          -webkit-mask-position: left top, right top;
          -webkit-mask-repeat: no-repeat;
          mask-image:
            radial-gradient(circle 14px at 0 0, transparent 13.5px, #000 14px),
            radial-gradient(circle 14px at 100% 0, transparent 13.5px, #000 14px);
          mask-size: 50.5% 100%;
          mask-position: left top, right top;
          mask-repeat: no-repeat;
        }

        /* Desktop (>= 768px): 62% / 38% split with vertical perforation & top/bottom notches */
        @media (min-width: 768px) {
          .ticket-head-main {
            -webkit-mask-image: radial-gradient(circle 14px at 100% 0, transparent 13.5px, #000 14px);
            -webkit-mask-size: 100% 100%;
            -webkit-mask-repeat: no-repeat;
            mask-image: radial-gradient(circle 14px at 100% 0, transparent 13.5px, #000 14px);
            mask-size: 100% 100%;
            mask-repeat: no-repeat;
          }

          .ticket-head-stub {
            -webkit-mask-image: radial-gradient(circle 14px at 0 0, transparent 13.5px, #000 14px);
            -webkit-mask-size: 100% 100%;
            -webkit-mask-repeat: no-repeat;
            mask-image: radial-gradient(circle 14px at 0 0, transparent 13.5px, #000 14px);
            mask-size: 100% 100%;
            mask-repeat: no-repeat;
          }

          .ticket-body-main {
            -webkit-mask-image: radial-gradient(circle 14px at 100% 100%, transparent 13.5px, #000 14px);
            -webkit-mask-size: 100% 100%;
            -webkit-mask-repeat: no-repeat;
            mask-image: radial-gradient(circle 14px at 100% 100%, transparent 13.5px, #000 14px);
            mask-size: 100% 100%;
            mask-repeat: no-repeat;
          }

          .ticket-body-stub {
            -webkit-mask-image: radial-gradient(circle 14px at 0 100%, transparent 13.5px, #000 14px);
            -webkit-mask-size: 100% 100%;
            -webkit-mask-repeat: no-repeat;
            mask-image: radial-gradient(circle 14px at 0 100%, transparent 13.5px, #000 14px);
            mask-size: 100% 100%;
            mask-repeat: no-repeat;
          }
        }
      `}</style>

      {/* Single boarding-pass grid:
          Mobile: flex column (single coral strip -> Included -> Excluded)
          Desktop: 2x2 grid (62% main | 38% stub), keeping coral strip level and perforation continuous */}
      <div className="flex flex-col md:grid md:grid-cols-[62%_38%]">
        {/* Top strip - Left (Title) */}
        <div className="ticket-head-main -mb-px flex items-center rounded-t-3xl border-x border-t border-white/20 bg-[#F07850]/25 px-6 pb-2 pt-5 text-white backdrop-blur-xl md:mb-0 md:rounded-tl-3xl md:rounded-tr-none md:border-b md:border-r-2 md:border-b-white/15 md:border-r-white/25 md:[border-right-style:dashed] md:px-8 md:py-5">
          <h2
            className={`${heading.className} text-xl font-medium leading-snug sm:text-2xl`}
          >
            {pkg.title}
          </h2>
        </div>

        {/* Top strip - Right (Duration & Price) */}
        <div className="ticket-head-stub flex flex-wrap items-center gap-x-4 gap-y-1.5 border-x border-b border-white/20 border-b-white/15 bg-[#F07850]/25 px-6 pb-5 pt-1 text-white backdrop-blur-xl md:justify-end md:rounded-tr-3xl md:border-l-0 md:border-t md:px-8 md:py-5">
          <span className="text-xs font-medium uppercase tracking-wider text-white/90 sm:text-sm">
            {pkg.duration}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-white/30 sm:inline-block"
          />
          <span className="text-sm font-semibold tracking-tight text-[#F5EFE7] sm:text-base">
            {pkg.price}
          </span>
        </div>

        {/* Main part - Included (~62% on desktop) */}
        <div className="ticket-body-main border-x border-b-2 border-white/20 border-b-white/25 bg-black/45 px-6 pb-8 pt-6 text-white backdrop-blur-xl [border-bottom-style:dashed] md:rounded-bl-3xl md:border-b md:border-r-2 md:border-b-white/20 md:border-r-white/25 md:[border-bottom-style:solid] md:[border-right-style:dashed] md:px-8 md:py-8">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className={`${heading.className} text-2xl font-medium sm:text-[1.75rem]`}>
              What&apos;s Included
            </h3>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#F07850]/20 px-2 text-xs font-semibold text-[#F07850]">
              {pkg.included.length}
            </span>
          </div>

          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {pkg.included.map((item, i) => {
              const Icon = getIncludedIcon(item);
              return (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-sm leading-snug text-white/90"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F07850]/20 text-[#F07850]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="pt-1">{item}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Stub - Not Included (~38% on desktop) */}
        <div className="ticket-body-stub flex flex-col rounded-b-3xl border-x border-b border-white/20 bg-black/45 px-6 pb-7 pt-6 text-white backdrop-blur-xl md:rounded-bl-none md:rounded-br-3xl md:border-l-0 md:px-7 md:py-8">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className={`${heading.className} text-xl font-medium sm:text-2xl`}>
              Not Included
            </h3>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-white/10 px-2 text-xs font-semibold text-white/80">
              {totalExcluded}
            </span>
          </div>

          <ul className="mt-4 divide-y divide-white/10">
            {visibleExcluded.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 py-2.5 text-xs leading-relaxed text-white/75 first:pt-1 sm:text-[13px]"
              >
                <X
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/50"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {hiddenCount > 0 && (
            <button
              type="button"
              aria-expanded={showAllExcluded}
              onClick={() => setShowAllExcluded((prev) => !prev)}
              className="mt-3 self-start rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/90 transition-colors hover:border-[#F07850] hover:bg-[#F07850] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07850] focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
            >
              {showAllExcluded ? "Show less" : `+ ${hiddenCount} more`}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
