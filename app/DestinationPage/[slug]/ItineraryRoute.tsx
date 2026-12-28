"use client";

import { useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Playfair_Display, Inter } from "next/font/google";
import {
  Camera,
  ChevronDown,
  Compass,
  Hotel,
  Landmark,
  MapPin,
  Mountain,
  PlaneLanding,
  PlaneTakeoff,
  Sparkles,
  Store,
  Waves,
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

const ACCENT = "#F07850";

const MAP_W = 1080;
const MAP_H = 1346;

type PinPoint = {
  x: number;
  y: number;
  labelSide: "left" | "right";
};

const FALLBACK_ICONS = [
  Compass,
  Mountain,
  Landmark,
  Camera,
  Store,
  Waves,
  Hotel,
];

function getDayIcon(title: string, index: number, total: number) {
  const t = title.toLowerCase();
  if (index === 0 || t.includes("arrival")) return PlaneLanding;
  if (index === total - 1 || t.includes("departure")) return PlaneTakeoff;
  if (
    t.includes("mountain") ||
    t.includes("volcano") ||
    t.includes("fuji") ||
    t.includes("ski") ||
    t.includes("shymbulak") ||
    t.includes("gorge") ||
    t.includes("lake")
  ) {
    return Mountain;
  }
  if (
    t.includes("island") ||
    t.includes("beach") ||
    t.includes("rafting") ||
    t.includes("water")
  ) {
    return Waves;
  }
  if (
    t.includes("temple") ||
    t.includes("cathedral") ||
    t.includes("kyoto") ||
    t.includes("nara") ||
    t.includes("cultural") ||
    t.includes("city tour")
  ) {
    return Landmark;
  }
  if (t.includes("shopping") || t.includes("market") || t.includes("bazaar")) {
    return Store;
  }
  if (t.includes("safari") || t.includes("game drive")) return Compass;
  if (t.includes("leisure") || t.includes("spa")) return Sparkles;
  return FALLBACK_ICONS[index % FALLBACK_ICONS.length];
}

function buildPinsAndPath(count: number): { pins: PinPoint[]; path: string } {
  if (count <= 0) return { pins: [], path: "" };

  // Alternating horizontal positions kept comfortably inside [25%, 72%]
  // so labels on alternating sides never collide even at 375px viewport width.
  const leftPositions = [26, 29, 25, 30];
  const rightPositions = [70, 67, 72, 68];

  const pins: PinPoint[] = Array.from({ length: count }, (_, i) => {
    const y = count === 1 ? 50 : 85 - (i / (count - 1)) * 73;
    const isLeft = i % 2 === 0;
    const cycle = Math.floor(i / 2);
    const x = isLeft
      ? leftPositions[cycle % leftPositions.length]
      : rightPositions[cycle % rightPositions.length];
    return {
      x,
      y,
      labelSide: x < 50 ? "right" : "left",
    };
  });

  const pts = pins.map((p) => ({
    x: Math.round((p.x / 100) * MAP_W * 10) / 10,
    y: Math.round((p.y / 100) * MAP_H * 10) / 10,
  }));

  if (pts.length === 1) {
    return { pins, path: `M ${pts[0].x} ${pts[0].y}` };
  }

  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const dy = b.y - a.y;
    const c1y = Math.round((a.y + dy * 0.55) * 10) / 10;
    const c2y = Math.round((b.y - dy * 0.55) * 10) / 10;
    d += ` C ${a.x} ${c1y}, ${b.x} ${c2y}, ${b.x} ${b.y}`;
  }

  return { pins, path: d };
}

export default function ItineraryRoute({
  pkg,
  heroImage,
}: {
  pkg: HolidayPackage;
  heroImage: string;
}) {
  const days = pkg.expandedItinerary;
  const total = days.length;

  const [openDays, setOpenDays] = useState<number[]>([]);
  const [active, setActive] = useState<number | null>(null);

  const reduce = useReducedMotion();
  const rawMaskId = useId();
  const maskId = `itinerary-route-${rawMaskId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInView = useInView(mapRef, { once: true, amount: 0.25 });

  const { pins, path } = useMemo(() => buildPinsAndPath(total), [total]);

  const allExpanded = total > 0 && openDays.length === total;

  const toggleDay = (index: number) => {
    setOpenDays((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handlePinClick = (index: number) => {
    const willOpen = !openDays.includes(index);
    toggleDay(index);
    setActive(index);
    if (willOpen) {
      rowRefs.current[index]?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "nearest",
      });
    }
  };

  const toggleAllDays = () => {
    setOpenDays(allExpanded ? [] : days.map((_, i) => i));
  };

  const activeDay = active !== null ? days[active] : null;

  return (
    <article
      id="itinerary-section"
      className={`${body.className} scroll-mt-24 rounded-3xl border border-white/20 bg-black/45 p-6 text-white shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-8`}
    >
      {/* Header row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-[0.22em]"
            style={{ color: ACCENT }}
          >
            {pkg.duration}
          </p>
          <h2
            className={`${heading.className} mt-1.5 text-3xl font-medium leading-tight sm:text-4xl`}
          >
            Itinerary
          </h2>
        </div>

        <button
          type="button"
          onClick={toggleAllDays}
          className="self-start rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white/90 transition-colors hover:border-[#F07850] hover:bg-[#F07850] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07850] focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 sm:self-auto"
        >
          {allExpanded ? "Collapse All" : "Expand All Days"}
        </button>
      </div>

      {/* Main layout: Map on top on mobile, two columns with sticky map on desktop */}
      <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[1fr_minmax(0,480px)] lg:items-start lg:gap-14">
        {/* ----------------------------- Day list ----------------------------- */}
        <ol className="order-2 lg:order-1">
          {days.map((d, i) => {
            const Icon = getDayIcon(d.title, i, total);
            const isOpen = openDays.includes(i);
            const isHighlighted = active === i;
            const panelId = `${maskId}-day-panel-${i}`;

            return (
              <li
                key={`${pkg.id}-${i}`}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className={`relative rounded-2xl transition-colors duration-200 ${
                  isHighlighted ? "bg-[#F07850]/15" : "bg-transparent"
                }`}
              >
                {/* Dashed connector line between day icons */}
                {i < total - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[31px] top-[52px] h-[calc(100%-2.25rem)] border-l-2 border-dashed border-white/25"
                  />
                )}

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleDay(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="flex w-full items-center gap-4 rounded-2xl p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F07850] focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
                >
                  <span
                    className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full text-white shadow-sm transition-transform duration-300"
                    style={{
                      background: ACCENT,
                      transform: isHighlighted ? "scale(1.15)" : "scale(1)",
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span
                          className="shrink-0 text-sm font-semibold"
                          style={{ color: ACCENT }}
                        >
                          Day {i + 1}
                        </span>
                        <span
                          className={`${heading.className} text-lg leading-snug text-white sm:text-xl`}
                        >
                          {d.title}
                        </span>
                      </span>

                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-white/70 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </span>
                </button>

                {/* Animated expanded details */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: reduce ? 0 : 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 px-3 pb-4 pt-1 text-sm leading-relaxed text-white/85 sm:pl-[68px] sm:pr-4">
                        {d.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}

                        {d.bullets && d.bullets.length > 0 && (
                          <ul className="space-y-1.5 pt-0.5">
                            {d.bullets.map((b, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                  style={{ background: ACCENT }}
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {d.note && (
                          <p className="whitespace-pre-line rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-xs leading-relaxed text-[#F5EFE7]/90 sm:text-sm">
                            {d.note}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>

        {/* ----------------------------- Route map ----------------------------- */}
        <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:self-start">
          <div
            ref={mapRef}
            className="relative mx-auto aspect-[1080/1346] w-full max-w-[480px] overflow-hidden rounded-3xl bg-neutral-900 shadow-2xl"
          >
            <Image
              src={heroImage}
              alt=""
              fill
              sizes="(min-width: 560px) 480px, calc(100vw - 80px)"
              quality={70}
              className="scale-110 object-cover blur-md"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/65" />

            {/* White dashed route drawing once on scroll */}
            <svg
              viewBox={`0 0 ${MAP_W} ${MAP_H}`}
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <mask id={maskId}>
                  <motion.path
                    d={path}
                    stroke="white"
                    strokeWidth={34}
                    strokeLinecap="round"
                    initial={{ pathLength: reduce ? 1 : 0 }}
                    animate={{ pathLength: reduce || mapInView ? 1 : 0 }}
                    transition={{
                      duration: reduce ? 0 : 2.2,
                      ease: "easeInOut",
                    }}
                  />
                </mask>
              </defs>
              <path
                d={path}
                stroke="white"
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray="2 20"
                mask={`url(#${maskId})`}
              />
            </svg>

            {/* Interactive day pins */}
            {days.map((d, i) => {
              const pin = pins[i];
              const isHighlighted = active === i;
              const isOpen = openDays.includes(i);
              const labelClass =
                pin.labelSide === "right"
                  ? "left-full top-1/2 ml-1.5 -translate-y-1/2"
                  : "right-full top-1/2 mr-1.5 -translate-y-1/2";

              return (
                <button
                  key={`${pkg.id}-pin-${i}`}
                  type="button"
                  aria-label={`Day ${i + 1}: ${d.title}`}
                  aria-expanded={isOpen}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onClick={() => handlePinClick(i)}
                  className="group absolute h-7 w-7 -translate-x-1/2 -translate-y-full rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 sm:h-9 sm:w-9"
                  style={{
                    left: `${pin.x}%`,
                    top: `${pin.y}%`,
                    zIndex: isHighlighted ? 20 : 10,
                  }}
                >
                  <MapPin
                    className="h-full w-full text-white drop-shadow-lg transition-transform duration-300"
                    style={{
                      fill: ACCENT,
                      transform: isHighlighted ? "scale(1.25)" : "scale(1)",
                      transformOrigin: "50% 100%",
                    }}
                  />
                  <span
                    className={`${heading.className} pointer-events-none absolute whitespace-nowrap text-sm font-semibold text-white transition-transform duration-300 [text-shadow:0_2px_10px_rgba(0,0,0,0.85)] sm:text-lg ${labelClass}`}
                    style={{
                      transform: isHighlighted ? "scale(1.06)" : "scale(1)",
                      transformOrigin:
                        pin.labelSide === "right"
                          ? "left center"
                          : "right center",
                    }}
                  >
                    Day {i + 1}
                  </span>
                </button>
              );
            })}

            {/* Compact bottom preview card on hover / focus */}
            <AnimatePresence>
              {activeDay && active !== null && (
                <motion.div
                  key={`${pkg.id}-preview-${active}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: reduce ? 0 : 0.18 }}
                  className="pointer-events-none absolute inset-x-2.5 bottom-2 z-30 flex items-center gap-2 rounded-xl border border-white/25 bg-black/70 px-3 py-1.5 text-white shadow-lg backdrop-blur-md sm:inset-x-3 sm:bottom-3 sm:gap-2.5 sm:rounded-2xl sm:px-4 sm:py-2"
                >
                  <span
                    className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white sm:px-2.5 sm:text-xs"
                    style={{ background: ACCENT }}
                  >
                    Day {active + 1}
                  </span>
                  <span className="truncate text-xs font-medium text-white/95 sm:text-sm">
                    {activeDay.title}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </article>
  );
}
