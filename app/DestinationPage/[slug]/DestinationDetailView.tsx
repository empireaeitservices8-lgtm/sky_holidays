"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  Tag,
} from "lucide-react";
import type { DestinationPackageGroup } from "../packages";
import BestTimeCalendar from "./BestTimeCalendar";
import HighlightsShowcase from "./HighlightsShowcase";
import ItineraryRoute from "./ItineraryRoute";
import PackageTicket from "./PackageTicket";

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

const glass =
  "rounded-3xl border border-white/20 bg-black/45 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-8";

export default function DestinationDetailView({
  destination,
  others,
}: {
  destination: DestinationPackageGroup;
  others: DestinationPackageGroup[];
}) {
  const [activePkgIndex, setActivePkgIndex] = useState(0);

  const pkg = destination.packages[activePkgIndex];

  const switchPackage = (index: number) => {
    setActivePkgIndex(index);
  };

  return (
    <section
      className={`${body.className} relative isolate min-h-screen text-white [clip-path:inset(0)]`}
    >
      {/* Fixed full-bleed background matching DestinationPage */}
      <div className="fixed inset-0 -z-10 bg-neutral-900">
        <Image
          src={destination.heroImage}
          alt={`${destination.name}, ${destination.country}`}
          fill
          priority
          sizes="100vw"
          quality={80}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.35),transparent_70%)]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-48 sm:px-6 sm:pt-52 lg:px-8">
        {/* Back link */}
        <Link
          href="/DestinationPage"
          className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-4 py-2 text-xs font-medium uppercase tracking-widest text-white/90 backdrop-blur-md transition hover:border-white/50 hover:bg-black/60 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Holidays
        </Link>

        {/* Hero Header */}
        <div className="mt-8 text-center sm:mt-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur">
            <MapPin className="h-3.5 w-3.5 text-[#F07850]" />
            <span>
              {pkg.city}
              {pkg.city !== destination.country ? `, ${destination.country}` : ""}
            </span>
          </div>

          <h1
            className={`${heading.className} mt-4 text-4xl font-medium leading-tight tracking-tight [text-shadow:0_4px_30px_rgba(0,0,0,0.75)] sm:text-5xl md:text-6xl`}
          >
            {pkg.title}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90 [text-shadow:0_2px_14px_rgba(0,0,0,0.85)] sm:text-lg">
            {destination.tagline}
          </p>

          {/* Key info pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-4 py-2 text-sm backdrop-blur">
              <Clock className="h-4 w-4 text-[#F07850]" />
              {pkg.duration}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F07850]/60 bg-[#F07850]/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              <Tag className="h-4 w-4 text-[#F07850]" />
              {pkg.price}
            </span>
          </div>
        </div>

        {/* Package selector tabs (shown when destination has multiple packages) */}
        {destination.packages.length > 1 && (
          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Available packages"
              className="inline-flex w-full max-w-xl flex-col gap-2 rounded-3xl border border-white/25 bg-black/50 p-2 backdrop-blur-xl sm:w-auto sm:flex-row sm:rounded-full"
            >
              {destination.packages.map((p, idx) => {
                const isActive = idx === activePkgIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => switchPackage(idx)}
                    className={`rounded-2xl px-6 py-3 text-sm font-medium transition sm:rounded-full ${
                      isActive
                        ? "bg-[#F07850] text-white shadow-lg"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="block font-semibold">{p.label}</span>
                    <span
                      className={`block text-xs ${
                        isActive ? "text-white/90" : "text-white/60"
                      }`}
                    >
                      {p.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Content sections */}
        <div className="mt-10 space-y-6 sm:mt-12 sm:space-y-8">
          {/* Overview */}
          <article className={glass}>
            <h2 className={`${heading.className} text-2xl sm:text-3xl`}>
              Overview
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-white/85 sm:text-base">
              {pkg.overview.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </article>

          {/* Highlights / Top Experiences / Why Unique */}
          {pkg.highlights && pkg.highlights.length > 0 && (
            <HighlightsShowcase
              key={`highlights-${pkg.id}`}
              title={pkg.highlightsTitle ?? "Highlights"}
              items={pkg.highlights}
              image={destination.cardImage}
              name={destination.name}
            />
          )}

          {/* Best Time to Visit (12-month calendar) */}
          <BestTimeCalendar key={`best-time-${pkg.id}`} pkg={pkg} />

          {/* Itinerary Route (RouteSection style) */}
          <ItineraryRoute
            key={`itinerary-${pkg.id}`}
            pkg={pkg}
            heroImage={destination.heroImage}
          />

          {/* Included & Excluded (travel ticket) */}
          <PackageTicket key={`ticket-${pkg.id}`} pkg={pkg} />

          {/* Enquire CTA */}
          <article className={`${glass} text-center`}>
            <h2 className={`${heading.className} text-2xl sm:text-4xl`}>
              Ready to explore {destination.name}?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Book the{" "}
              <span className="font-medium text-white">{pkg.title}</span> (
              {pkg.duration}) starting from{" "}
              <span className="font-semibold text-[#F5EFE7]">{pkg.price}</span>.
              Get in touch with our team to customize your dates and hotels.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#F07850] px-8 py-3.5 text-sm font-semibold text-white shadow-xl transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Book / Enquire Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/DestinationPage"
                className="rounded-full bg-[#F5EFE7] px-8 py-3.5 text-sm font-semibold text-[#1f1a16] shadow-xl transition hover:-translate-y-0.5 hover:scale-[1.02]"
              >
                All Holidays
              </Link>
            </div>
          </article>

          {/* Other Holiday Packages */}
          <div className="pt-4">
            <h2
              className={`${heading.className} text-center text-2xl [text-shadow:0_2px_14px_rgba(0,0,0,0.8)] sm:text-3xl`}
            >
              More Holiday Packages
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/DestinationPage/${other.slug}`}
                  className="group relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-white/25 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-white/70"
                >
                  <Image
                    src={other.cardImage}
                    alt={`${other.name}, ${other.country}`}
                    fill
                    sizes="(min-width:1024px) 18vw, (min-width:640px) 30vw, 45vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-left [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
                    <p className={`${heading.className} text-lg leading-tight`}>
                      {other.name}
                    </p>
                    <p className="text-xs text-white/85">{other.city}</p>
                    <p className="mt-1 text-[11px] font-medium text-[#F07850]">
                      From {other.startingPrice}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
