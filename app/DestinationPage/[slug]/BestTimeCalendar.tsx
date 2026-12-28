"use client";

import { useEffect, useMemo, useState } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import { Sun } from "lucide-react";
import type { HolidayPackage, SeasonInfo } from "../packages";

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

const ACCENT = "#F07850";

const MONTHS = [
  { num: 1, name: "January", short: "Jan" },
  { num: 2, name: "February", short: "Feb" },
  { num: 3, name: "March", short: "Mar" },
  { num: 4, name: "April", short: "Apr" },
  { num: 5, name: "May", short: "May" },
  { num: 6, name: "June", short: "Jun" },
  { num: 7, name: "July", short: "Jul" },
  { num: 8, name: "August", short: "Aug" },
  { num: 9, name: "September", short: "Sep" },
  { num: 10, name: "October", short: "Oct" },
  { num: 11, name: "November", short: "Nov" },
  { num: 12, name: "December", short: "Dec" },
] as const;

const TONE_LABEL: Record<SeasonInfo["tone"], string> = {
  best: "Best",
  good: "Good",
  low: "Low season",
};

const TONE_TILE_STYLE: Record<SeasonInfo["tone"], string> = {
  best: "bg-[#F07850] text-[#1f1a16] border-[#F07850]",
  good: "bg-[#F07850]/25 text-white border-[#F07850]/50",
  low: "bg-white/10 text-white/80 border-white/20",
};

const TONE_BADGE_STYLE: Record<SeasonInfo["tone"], string> = {
  best: "bg-[#F07850] text-[#1f1a16]",
  good: "bg-[#F07850]/30 text-white",
  low: "bg-white/15 text-white/90",
};

export default function BestTimeCalendar({ pkg }: { pkg: HolidayPackage }) {
  const seasons = pkg.seasons;

  // Map each month number (1–12) to its season index.
  // Later entries override earlier ones so Shoulder Months wins in April (4) & November (11) for Maldives.
  const monthToSeasonIndex = useMemo(() => {
    const map = new Map<number, number>();
    seasons.forEach((s, idx) => {
      s.months.forEach((m) => {
        map.set(m, idx);
      });
    });
    return map;
  }, [seasons]);

  const defaultSeasonIndex = useMemo(() => {
    const bestIdx = seasons.findIndex((s) => s.tone === "best");
    return bestIdx >= 0 ? bestIdx : seasons.length > 0 ? 0 : null;
  }, [seasons]);

  const [selectedSeason, setSelectedSeason] = useState<number | null>(
    defaultSeasonIndex
  );
  const [hoveredSeason, setHoveredSeason] = useState<number | null>(null);
  const [currentMonth, setCurrentMonth] = useState<number | null>(null);

  // Set current month after mount to avoid hydration mismatches
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setCurrentMonth(new Date().getMonth() + 1);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const activeSeasonIndex = hoveredSeason ?? selectedSeason;
  const activeSeason =
    activeSeasonIndex !== null ? seasons[activeSeasonIndex] ?? null : null;

  return (
    <article
      className={`${body.className} rounded-3xl border border-white/20 bg-black/45 p-6 text-white shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-8`}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <Sun className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
        <h2
          className={`${heading.className} text-3xl font-medium leading-tight sm:text-4xl`}
        >
          {pkg.bestTimeTitle}
        </h2>
      </div>

      {pkg.bestTimeIntro && (
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/85 sm:text-base">
          {pkg.bestTimeIntro}
        </p>
      )}

      {pkg.seasonsHeading && (
        <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
          {pkg.seasonsHeading}
        </h3>
      )}

      {/* 12-Month Calendar Grid */}
      <div
        role="group"
        aria-label="Best time to visit by month"
        onMouseLeave={() => setHoveredSeason(null)}
        className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6"
      >
        {MONTHS.map((m) => {
          const seasonIdx = monthToSeasonIndex.get(m.num) ?? null;
          const season = seasonIdx !== null ? seasons[seasonIdx] : null;
          const isInActiveSeason =
            seasonIdx !== null && seasonIdx === activeSeasonIndex;
          const isSelectedSeason =
            seasonIdx !== null && seasonIdx === selectedSeason;
          const isNow = currentMonth === m.num;

          const tileToneClass = season
            ? TONE_TILE_STYLE[season.tone]
            : "bg-transparent text-white/50 border-white/15";

          return (
            <button
              key={m.num}
              type="button"
              disabled={!season}
              aria-pressed={season ? isSelectedSeason : undefined}
              aria-label={
                season
                  ? `${m.name}: ${TONE_LABEL[season.tone]} — ${season.season}${isNow ? " (Current month)" : ""}`
                  : `${m.name}${isNow ? " (Current month)" : ""}`
              }
              onMouseEnter={() => {
                if (seasonIdx !== null) setHoveredSeason(seasonIdx);
              }}
              onFocus={() => {
                if (seasonIdx !== null) setHoveredSeason(seasonIdx);
              }}
              onBlur={() => setHoveredSeason(null)}
              onClick={() => {
                if (seasonIdx !== null) {
                  setSelectedSeason(seasonIdx);
                  setHoveredSeason(null);
                }
              }}
              className={`relative flex min-h-[68px] flex-col items-start justify-between rounded-2xl border p-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 sm:min-h-[76px] sm:p-3.5 ${tileToneClass} ${
                isInActiveSeason
                  ? "border-white shadow-lg brightness-110"
                  : season
                    ? "hover:border-white/50 hover:brightness-110"
                    : "cursor-default"
              } ${
                isNow
                  ? "ring-2 ring-[#F5EFE7] ring-offset-2 ring-offset-black/40"
                  : ""
              }`}
            >
              <span className="flex w-full items-center justify-between gap-1">
                <span className="text-xs font-semibold sm:text-sm">
                  <span className="sm:hidden">{m.short}</span>
                  <span className="hidden sm:inline">{m.name}</span>
                </span>
                {isNow && (
                  <span className="rounded-full bg-[#F5EFE7] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#1f1a16]">
                    Now
                  </span>
                )}
              </span>

              <span className="mt-2 block text-[11px] font-medium leading-none opacity-90">
                {season ? TONE_LABEL[season.tone] : "\u00A0"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/75">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 rounded border border-[#F07850] bg-[#F07850]"
          />
          Best
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 rounded border border-[#F07850]/50 bg-[#F07850]/25"
          />
          Good
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 rounded border border-white/20 bg-white/10"
          />
          Low season
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 rounded border border-white/30 ring-2 ring-[#F5EFE7] ring-offset-1 ring-offset-black/40"
          />
          Current month
        </span>
      </div>

      {/* Fixed-height season detail area */}
      <div
        aria-live="polite"
        className="mt-5 flex min-h-[128px] flex-col justify-center rounded-2xl border border-white/15 bg-white/5 px-4 py-4 sm:min-h-[108px] sm:px-6"
      >
        {activeSeason ? (
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${TONE_BADGE_STYLE[activeSeason.tone]}`}
              >
                {TONE_LABEL[activeSeason.tone]}
              </span>
              <p className={`${heading.className} text-lg font-medium text-white sm:text-xl`}>
                {activeSeason.season}
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              {activeSeason.description}
            </p>
          </div>
        ) : (
          <p className="text-sm text-white/60">
            Select a highlighted month to view season details.
          </p>
        )}
      </div>

      {pkg.bestTimeNote && (
        <p className="mt-4 text-sm italic text-white/75">
          {pkg.bestTimeNote}
        </p>
      )}
    </article>
  );
}
