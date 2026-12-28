"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Binoculars,
  Bird,
  CalendarDays,
  Camera,
  Car,
  Compass,
  Flame,
  Heart,
  Home,
  Map as MapIcon,
  Mountain,
  PawPrint,
  Star,
  Sunrise,
  Sunset,
  Tent,
  Ticket,
  Utensils,
  Waves,
  type LucideIcon,
} from "lucide-react";

import type { HolidayDestination } from "@/data/holidays";

export const ACCENT = "#b45309";

/* ========================= Activity icons ========================= */

/** Every icon a safari activity can use. Add more here, then use the key in wildlifeActivities */
export const WILDLIFE_ICONS = {
  jeep: Car,
  binoculars: Binoculars,
  camera: Camera,
  sunrise: Sunrise,
  sunset: Sunset,
  tent: Tent,
  village: Home,
  mountain: Mountain,
  river: Waves,
  bird: Bird,
  picnic: Utensils,
  campfire: Flame,
  paw: PawPrint,
} satisfies Record<string, LucideIcon>;

export type WildlifeIconName = keyof typeof WILDLIFE_ICONS;

export function ActivityIcon({
  name,
  size = 24,
  className = "",
}: {
  name: WildlifeIconName;
  size?: number;
  className?: string;
}) {
  const Icon = WILDLIFE_ICONS[name] ?? Compass;
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" className={className} />;
}

/* ========================= Activities per destination ========================= */

export interface WildlifeActivity {
  icon: WildlifeIconName;
  label: string;
}

/** Keyed by destination slug. Used by the "Things to do" section on the page. */
export const wildlifeActivities: Record<string, WildlifeActivity[]> = {
  "maasai-mara": [
    { icon: "jeep", label: "Game Drives" },
    { icon: "binoculars", label: "Great Migration" },
    { icon: "paw", label: "Big Five" },
    { icon: "river", label: "Mara River" },
    { icon: "village", label: "Maasai Village" },
    { icon: "sunset", label: "Sundowners" },
  ],
  amboseli: [
    { icon: "paw", label: "Elephant Herds" },
    { icon: "mountain", label: "Kilimanjaro Views" },
    { icon: "jeep", label: "Game Drives" },
    { icon: "camera", label: "Observation Hill" },
    { icon: "bird", label: "Bird Watching" },
    { icon: "village", label: "Maasai Village" },
  ],
  serengeti: [
    { icon: "binoculars", label: "Great Migration" },
    { icon: "jeep", label: "Game Drives" },
    { icon: "sunrise", label: "Balloon Safari" },
    { icon: "paw", label: "Big Cats" },
    { icon: "tent", label: "Camp Under Stars" },
    { icon: "camera", label: "Wildlife Photography" },
  ],
  ngorongoro: [
    { icon: "jeep", label: "Crater Floor Drive" },
    { icon: "paw", label: "Black Rhino" },
    { icon: "bird", label: "Lake Magadi" },
    { icon: "river", label: "Hippo Pools" },
    { icon: "picnic", label: "Crater Picnic" },
    { icon: "village", label: "Maasai Visit" },
  ],
  kruger: [
    { icon: "paw", label: "Big Five" },
    { icon: "jeep", label: "Game Drives" },
    { icon: "sunset", label: "Night Drives" },
    { icon: "bird", label: "Birding" },
    { icon: "campfire", label: "Bush Braai" },
    { icon: "camera", label: "Bush Photography" },
  ],
};

/* ========================= Package info per destination ========================= */

const AMENITY_ICONS = {
  lodge: BedDouble,
  meal: Utensils,
  drive: Car,
  tour: MapIcon,
  ticket: Ticket,
} satisfies Record<string, LucideIcon>;

type AmenityIcon = keyof typeof AMENITY_ICONS;

export interface WildlifePackage {
  rating: string;
  days: string;
  /** shown as typed, so you can use "$2,199", "₹1,84,999", etc. */
  price: string;
  blurb: string;
  /** keep to 3 so the row fits on small cards */
  amenities: { icon: AmenityIcon; label: string }[];
}

/**
 * PLACEHOLDER values: replace the rating, days, price and text with your real package details.
 * Keyed by destination slug (same slugs as above).
 */
export const wildlifePackages: Record<string, WildlifePackage> = {
  "maasai-mara": {
    rating: "4.9",
    days: "5 Days",
    price: "AED 4,199",
    blurb: "4×4 Safari Land Cruiser game drives, Great Rift Valley views and full-board stay at Masai Mara.",
    amenities: [
      { icon: "lodge", label: "Lodge" },
      { icon: "meal", label: "Meals" },
      { icon: "drive", label: "Game Drives" },
    ],
  },
  amboseli: {
    rating: "4.8",
    days: "7 Days",
    price: "AED 9,599",
    blurb: "Nairobi, Lake Nakuru flamingos, Lake Naivasha boat ride and Masai Mara Big Five safari.",
    amenities: [
      { icon: "lodge", label: "Lodge" },
      { icon: "meal", label: "Meals" },
      { icon: "drive", label: "Game Drives" },
    ],
  },
  serengeti: {
    rating: "4.9",
    days: "7 Days",
    price: "$2,899",
    blurb: "Vast open plains, big cats and the world's greatest wildlife migration.",
    amenities: [
      { icon: "lodge", label: "Lodge" },
      { icon: "meal", label: "Meals" },
      { icon: "drive", label: "Game Drives" },
    ],
  },
  ngorongoro: {
    rating: "4.9",
    days: "5 Days",
    price: "$2,099",
    blurb: "A volcanic crater packed with wildlife, from black rhino to flamingos.",
    amenities: [
      { icon: "lodge", label: "Lodge" },
      { icon: "meal", label: "Meals" },
      { icon: "ticket", label: "Park Fees" },
    ],
  },
  kruger: {
    rating: "4.8",
    days: "6 Days",
    price: "$1,799",
    blurb: "South Africa's flagship park and a top spot to see the Big Five.",
    amenities: [
      { icon: "lodge", label: "Lodge" },
      { icon: "meal", label: "Meals" },
      { icon: "drive", label: "Game Drives" },
    ],
  },
};

const PACKAGE_ROUTES: Record<string, string> = {
  "maasai-mara": "/DestinationPage/kenya",
  amboseli: "/DestinationPage/kenya",
};

const DEFAULT_PACKAGE: WildlifePackage = {
  rating: "4.8",
  days: "6 Days",
  price: "$1,999",
  blurb: "Thrilling game drives, wild landscapes and unforgettable animal encounters.",
  amenities: [
    { icon: "lodge", label: "Lodge" },
    { icon: "meal", label: "Meals" },
    { icon: "drive", label: "Game Drives" },
  ],
};

/* ============================== Card ============================== */

interface Props {
  destination: HolidayDestination;
  /** kept so the page can keep passing it; the card itself shows package info */
  activities?: WildlifeActivity[];
  onEnquire: (name: string) => void;
  /** true for the duplicated marquee copies, so the DOM id is not repeated */
  isClone?: boolean;
}

/** Lodge | Meals | Game Drives row */
function AmenityRow({
  items,
  className = "",
}: {
  items: WildlifePackage["amenities"];
  className?: string;
}) {
  return (
    <ul
      aria-label="Included"
      className={`flex items-center justify-between divide-x divide-slate-200 ${className}`}
    >
      {items.map((a, i) => {
        const Icon = AMENITY_ICONS[a.icon];
        return (
          <li
            key={`${a.label}-${i}`}
            className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap text-[10px] font-medium text-slate-700 sm:text-[11px] ${
              i === 0 ? "pl-0" : "pl-1"
            }`}
          >
            <Icon size={16} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-slate-800" />
            {a.label}
          </li>
        );
      })}
    </ul>
  );
}

export default function WildlifeDestinationCard({
  destination: d,
  onEnquire,
  isClone = false,
}: Props) {
  const [liked, setLiked] = useState(false);
  const pkg = wildlifePackages[d.slug] ?? DEFAULT_PACKAGE;

  return (
    <article id={isClone ? undefined : `dest-${d.slug}`} className="group relative h-full w-full">
      {/* ===================== State A (normal): white card ===================== */}
      <div className="flex h-full flex-col rounded-[28px] bg-white p-3 shadow-[0_26px_60px_-18px_rgba(70,40,10,0.55)]">
        <div
          className="relative min-h-0 flex-1 overflow-hidden rounded-[20px]"
          style={{ background: d.fallback }}
        >
          <img
            src={d.image}
            alt={`${d.name}, ${d.country}`}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="px-2 pb-1 pt-3.5">
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-slate-500">
            {d.country}
          </p>
          <h3 className="mt-1 truncate text-xl font-bold leading-tight text-slate-900" title={d.name}>
            {d.name}
          </h3>
          <p className="mt-1.5 flex items-center gap-2 text-sm text-slate-700">
            <Star size={16} aria-hidden="true" className="fill-amber-500 text-amber-500" />
            <span>{pkg.rating}</span>
            <span aria-hidden="true" className="h-3.5 w-px bg-slate-300" />
            <span>{pkg.days}</span>
          </p>

          <div className="mt-3 border-t border-slate-200" />
          <AmenityRow items={pkg.amenities} className="py-2.5" />
          <div className="border-t border-slate-200" />

          <div className="mt-3 flex items-end justify-between gap-3">
            <div>
              <p className="text-sm text-slate-600">From</p>
              <p className="text-2xl font-bold leading-tight text-slate-900">{pkg.price}</p>
            </div>
            {PACKAGE_ROUTES[d.slug] ? (
              <Link
                href={PACKAGE_ROUTES[d.slug]}
                tabIndex={isClone ? -1 : undefined}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700 sm:px-5"
              >
                View Package <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : (
              <button
                onClick={() => onEnquire(d.name)}
                tabIndex={isClone ? -1 : undefined}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700 sm:px-5"
              >
                View Package <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ============ State B (on hover / focus): full-size photo, text over it ============ */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] opacity-0 shadow-[0_26px_60px_-18px_rgba(70,40,10,0.7)] transition-opacity duration-500 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 motion-reduce:transition-none"
        style={{ background: d.fallback }}
      >
        <img
          src={d.image}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        {/* Dark at the top (for the text) and fades out, so the photo stays clear below */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(40,22,8,0.8) 0%, rgba(40,22,8,0.55) 28%, rgba(40,22,8,0.12) 52%, rgba(40,22,8,0.05) 70%, rgba(40,22,8,0.25) 100%)",
          }}
        />

        {/* Text over the image */}
        <div className="absolute inset-x-0 top-0 p-6 pr-16 text-white sm:p-7 sm:pr-20">
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/85">
            {d.country}
          </p>
          <h3 className="mt-2 text-3xl font-bold leading-[1.05] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
            {d.name}
          </h3>
          <p className="mt-2.5 line-clamp-2 text-xs leading-snug text-white/90 sm:text-sm">
            {pkg.blurb}
          </p>

          <div className="mt-3 h-px w-24 bg-white/30" />

          <p className="mt-3 flex items-center gap-2 text-sm text-white">
            <CalendarDays size={18} aria-hidden="true" />
            {pkg.days}
          </p>

          <p className="mt-3 text-sm text-white/90">From</p>
          <p className="text-4xl font-bold leading-tight sm:text-[2.6rem]">{pkg.price}</p>
        </div>

        {/* White panel at the bottom: included items + button */}
        <div className="absolute inset-x-3 bottom-3 rounded-[22px] bg-white p-3.5 shadow-lg">
          <AmenityRow items={pkg.amenities} className="pb-3 pt-1" />
          {PACKAGE_ROUTES[d.slug] ? (
            <Link
              href={PACKAGE_ROUTES[d.slug]}
              aria-label={`View package: ${d.name}`}
              tabIndex={isClone ? -1 : undefined}
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-slate-900 py-3.5 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              View Package <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <button
              onClick={() => onEnquire(d.name)}
              aria-label={`View package: ${d.name}`}
              tabIndex={isClone ? -1 : undefined}
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-slate-900 py-3.5 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              View Package <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Heart button: one button above both states, white on the normal card, dark glass on hover */}
      <button
        type="button"
        onClick={() => setLiked((v) => !v)}
        aria-pressed={liked}
        tabIndex={isClone ? -1 : undefined}
        aria-label={liked ? `Remove ${d.name} from favourites` : `Save ${d.name} to favourites`}
        className="absolute right-6 top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-800 shadow-md backdrop-blur transition group-hover:bg-slate-900/55 group-hover:text-white group-hover:shadow-none group-focus-within:bg-slate-900/55 group-focus-within:text-white sm:h-11 sm:w-11"
      >
        <Heart
          size={20}
          strokeWidth={1.8}
          aria-hidden="true"
          className={liked ? "fill-rose-500 text-rose-500" : ""}
        />
      </button>
    </article>
  );
}