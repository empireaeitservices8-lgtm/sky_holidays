"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Bike,
  Binoculars,
  CalendarDays,
  Camera,
  Coffee,
  Compass,
  Flower2,
  Footprints,
  Heart,
  Map as MapIcon,
  Mountain,
  Snowflake,
  Star,
  Sun,
  Tent,
  Ticket,
  Utensils,
  Waves,
  type LucideIcon,
} from "lucide-react";

import type { HolidayDestination } from "@/data/holidays";

export const GREEN = "#2f8f6b";

/* ========================= Activity icons ========================= */

export const MOUNTAIN_ICONS = {
  bike: Bike,
  binoculars: Binoculars,
  camera: Camera,
  coffee: Coffee,
  compass: Compass,
  spa: Flower2,
  walk: Footprints,
  mountain: Mountain,
  snow: Snowflake,
  sun: Sun,
  tent: Tent,
  dining: Utensils,
  waves: Waves,
} satisfies Record<string, LucideIcon>;

export type MountainIconName = keyof typeof MOUNTAIN_ICONS;

export function ActivityIcon({
  name,
  size = 24,
  className = "",
}: {
  name: MountainIconName;
  size?: number;
  className?: string;
}) {
  const Icon = MOUNTAIN_ICONS[name] ?? Compass;
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" className={className} />;
}

/* ========================= Activities per destination ========================= */

export interface MountainActivity {
  icon: MountainIconName;
  label: string;
}

/**
 * Keyed by destination slug. Used by the "Things to do" section on the page.
 * Slugs: jungfraujoch, mount-titlis, mount-fuji, shymbulak
 */
export const mountainActivities: Record<string, MountainActivity[]> = {
  // Mount Jungfraujoch, Switzerland
  jungfraujoch: [
    { icon: "snow", label: "Glacier Views" },
    { icon: "binoculars", label: "Sphinx Observatory" },
    { icon: "snow", label: "Ice Palace" },
    { icon: "compass", label: "Scenic Train Ride" },
    { icon: "walk", label: "Snow Plateau Walk" },
    { icon: "coffee", label: "Mountain Café" },
  ],
  // Mount Titlis, Switzerland
  "mount-titlis": [
    { icon: "mountain", label: "Titlis Cliff Walk" },
    { icon: "snow", label: "Glacier Cave" },
    { icon: "compass", label: "Rotair Cable Car" },
    { icon: "snow", label: "Snow Play" },
    { icon: "camera", label: "Panorama Views" },
    { icon: "dining", label: "Mountain Dining" },
  ],
  // Mount Fuji, Japan
  "mount-fuji": [
    { icon: "camera", label: "Fuji Viewpoints" },
    { icon: "waves", label: "Lake Kawaguchi" },
    { icon: "mountain", label: "Chureito Pagoda" },
    { icon: "spa", label: "Hot Springs" },
    { icon: "sun", label: "Sunrise Views" },
    { icon: "walk", label: "Hiking Trails" },
  ],
  // Shymbulak Ski Resort, Kazakhstan
  shymbulak: [
    { icon: "snow", label: "Skiing" },
    { icon: "snow", label: "Snowboarding" },
    { icon: "compass", label: "Gondola Ride" },
    { icon: "walk", label: "Mountain Hiking" },
    { icon: "camera", label: "Alpine Views" },
    { icon: "coffee", label: "Mountain Café" },
  ],
};

/* ========================= Package info per destination ========================= */

const AMENITY_ICONS = {
  hotel: BedDouble,
  meal: Utensils,
  tour: MapIcon,
  ticket: Ticket,
} satisfies Record<string, LucideIcon>;

type AmenityIcon = keyof typeof AMENITY_ICONS;

export interface MountainPackage {
  rating: string;
  days: string;
  /** shown as typed, so you can use "$1,499", "₹1,24,999", etc. */
  price: string;
  blurb: string;
  /** keep to 3 so the row fits on small cards */
  amenities: { icon: AmenityIcon; label: string }[];
}

/**
 * PLACEHOLDER values: replace the rating, days, price and text with your real package details.
 * Keyed by destination slug (same slugs as above).
 */
export const mountainPackages: Record<string, MountainPackage> = {
  jungfraujoch: {
    rating: "4.9",
    days: "7 Days",
    price: "$1,499",
    blurb: "Glaciers, the Sphinx Observatory and a scenic train ride to the top of Europe.",
    amenities: [
      { icon: "hotel", label: "Hotel" },
      { icon: "meal", label: "Breakfast" },
      { icon: "ticket", label: "Train Pass" },
    ],
  },
  "mount-titlis": {
    rating: "4.8",
    days: "6 Days",
    price: "$1,399",
    blurb: "Cliff walks, glacier caves and a rotating cable car above the Swiss Alps.",
    amenities: [
      { icon: "hotel", label: "Hotel" },
      { icon: "meal", label: "Breakfast" },
      { icon: "tour", label: "Guided Tours" },
    ],
  },
  "mount-fuji": {
    rating: "4.9",
    days: "7 Days",
    price: "AED 9,877",
    blurb: "Tokyo, Mount Fuji, Kawaguchiko ryokan stay, Kyoto and Osaka on our 7-day Sakura tour.",
    amenities: [
      { icon: "hotel", label: "Hotel" },
      { icon: "meal", label: "Breakfast" },
      { icon: "tour", label: "Guided Tours" },
    ],
  },
  shymbulak: {
    rating: "4.7",
    days: "4 Days",
    price: "AED 1,999",
    blurb: "Almaty city tour, Kok Tobe cable car and alpine adventures at Shymbulak Ski Resort.",
    amenities: [
      { icon: "hotel", label: "4★ Hotel" },
      { icon: "meal", label: "Breakfast" },
      { icon: "ticket", label: "Cable Car" },
    ],
  },
};

const PACKAGE_ROUTES: Record<string, string> = {
  "mount-fuji": "/DestinationPage/japan",
  shymbulak: "/DestinationPage/kazakhstan",
};

const DEFAULT_PACKAGE: MountainPackage = {
  rating: "4.8",
  days: "7 Days",
  price: "$1,499",
  blurb: "Breathtaking mountains, serene views and unforgettable experiences.",
  amenities: [
    { icon: "hotel", label: "Hotel" },
    { icon: "meal", label: "Breakfast" },
    { icon: "tour", label: "Guided Tours" },
  ],
};

/* ============================== Card ============================== */

interface Props {
  destination: HolidayDestination;
  /** kept so the page can keep passing it; the card itself shows package info */
  activities?: MountainActivity[];
  onEnquire: (name: string) => void;
  /** true for the duplicated marquee copy, so the DOM id is not repeated */
  isClone?: boolean;
}

/** Hotel | Breakfast | Guided Tours row. `size` changes spacing between the two card states */
function AmenityRow({
  items,
  className = "",
}: {
  items: MountainPackage["amenities"];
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

export default function MountainDestinationCard({
  destination: d,
  onEnquire,
  isClone = false,
}: Props) {
  const [liked, setLiked] = useState(false);
  const pkg = mountainPackages[d.slug] ?? DEFAULT_PACKAGE;

  return (
    <article id={isClone ? undefined : `dest-${d.slug}`} className="group relative h-full w-full">
      {/* ===================== State A (normal): white card ===================== */}
      <div className="flex h-full flex-col rounded-[28px] bg-white p-3 shadow-[0_26px_60px_-18px_rgba(15,40,30,0.55)]">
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
          <h3 className="mt-1 text-xl font-bold leading-tight text-slate-900" title={d.name}>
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
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] opacity-0 shadow-[0_26px_60px_-18px_rgba(15,40,30,0.7)] transition-opacity duration-500 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 motion-reduce:transition-none"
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
              "linear-gradient(180deg, rgba(10,30,46,0.78) 0%, rgba(10,30,46,0.55) 28%, rgba(10,30,46,0.12) 52%, rgba(10,30,46,0.05) 70%, rgba(10,30,46,0.25) 100%)",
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