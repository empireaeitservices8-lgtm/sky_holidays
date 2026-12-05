"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Montserrat } from "next/font/google";
import { Check, ChevronLeft, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import {
  ENQUIRY_EMAIL,
  WHATSAPP_NUMBER,
  type HolidayCategory,
  type HolidayDestination,
} from "@/data/holidays";
import BeachDestinationCard, {
  ActivityIcon,
  beachActivities,
  type BeachActivity,
} from "./BeachDestinationCard";
import EnquiryModal from "./EnquiryModal";
import { useReveal } from "./useReveal";

/**
 * Photos are free Unsplash images (Unsplash License) loaded straight from their CDN.
 * To swap one, replace the photo id, or use your own file, e.g.  image: "/images/beach/maldives.jpg"
 * (put local files in public/images/beach/). `fallback` is shown if an image fails to load.
 * The page uses this list instead of category.destinations.
 */
const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&h=1500&q=80`;

export const beachDestinations: HolidayDestination[] = [
  {
    slug: "yona-beach-club-phuket",
    name: "Yona Beach Club, Phuket",
    country: "Thailand",
    image: photo("1687622675019-2f2c5aaebe38"),
    fallback: "linear-gradient(135deg,#0e7490,#38bdf8)",
  },
  {
    slug: "australia",
    name: "Australia",
    country: "Australia",
    image: photo("1575610119380-b72f37ac8719"),
    fallback: "linear-gradient(135deg,#0369a1,#67e8f9)",
  },
  {
    slug: "jeju-island",
    name: "Jeju Island",
    country: "South Korea",
    image: photo("1742974843741-6b2d3ef53386"),
    fallback: "linear-gradient(135deg,#166534,#5eead4)",
  },
  {
    slug: "seychelles",
    name: "Seychelles",
    country: "Seychelles",
    image: photo("1624971298015-01b12b6f8b4f"),
    fallback: "linear-gradient(135deg,#0f766e,#a7f3d0)",
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    image: photo("1720530522502-df0adff8143b"),
    fallback: "linear-gradient(135deg,#0891b2,#bae6fd)",
  },
];

const font = Montserrat({ subsets: ["latin"], display: "swap" });
const BLUE = "#1b9be0";
const GAP = 24; // px gap between marquee cards (matches gap-6)

const bannerSrc = (url: string) => url.replace("w=1600", "w=2400");

/* ============================== Small pieces ============================== */

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function WaveUnderline() {
  return (
    <svg width="44" height="8" viewBox="0 0 44 8" fill="none" aria-hidden="true" className="mx-auto mt-2">
      <path
        d="M0 4 Q5.5 0 11 4 T22 4 T33 4 T44 4"
        stroke={BLUE}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: ReactNode }) {
  return (
    <div className="mb-8 text-center md:mb-12">
      <h2 className="text-base font-extrabold uppercase tracking-[0.2em] sm:text-lg">{title}</h2>
      <WaveUnderline />
      <p className="mt-3 text-xs text-slate-500">{subtitle}</p>
    </div>
  );
}

/* ====================== Featured marquee (auto + arrows) ====================== */

function FeaturedMarquee({
  items,
  onEnquire,
}: {
  items: HolidayDestination[];
  onEnquire: (name: string) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  const focused = useRef(false);
  const touching = useRef(false);
  const pauseUntil = useRef(0);
  const anim = useRef<{ from: number; to: number; start: number; dur: number } | null>(null);

  // One "group" must be wider than the screen; the track holds 3 identical groups
  const copies = Math.max(1, Math.ceil(8 / Math.max(items.length, 1)));
  const group = Array.from({ length: copies }).flatMap(() => items);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SPEED = 32; // px per second: slow drift
    const groupWidth = () => el.scrollWidth / 3;

    let pos = groupWidth();
    el.scrollLeft = pos;
    let lastSet = el.scrollLeft;
    let last = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const gw = groupWidth();

      if (gw > 0) {
        // The visitor swiped / scrolled by hand: follow them and wait a moment
        if (Math.abs(el.scrollLeft - lastSet) > 0.5) {
          pos = el.scrollLeft;
          pauseUntil.current = Math.max(pauseUntil.current, now + 1800);
          anim.current = null;
        }

        let moved = false;
        const a = anim.current;
        if (a) {
          const t = Math.min((now - a.start) / a.dur, 1);
          pos = a.from + (a.to - a.from) * (1 - Math.pow(1 - t, 3));
          if (t >= 1) anim.current = null;
          moved = true;
        } else if (
          !reduce &&
          !hovering.current &&
          !focused.current &&
          !touching.current &&
          now > pauseUntil.current
        ) {
          pos += SPEED * dt;
          moved = true;
        }

        // Endless loop: keep the position inside the middle copy
        let wrapped = false;
        if (pos >= gw * 2) {
          pos -= gw;
          if (anim.current) {
            anim.current.from -= gw;
            anim.current.to -= gw;
          }
          wrapped = true;
        } else if (pos < gw) {
          pos += gw;
          if (anim.current) {
            anim.current.from += gw;
            anim.current.to += gw;
          }
          wrapped = true;
        }

        if (moved || wrapped) {
          el.scrollLeft = pos;
          lastSet = el.scrollLeft;
        }
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [items.length]);

  const nudge = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = (card?.offsetWidth ?? 320) + GAP;
    const now = performance.now();
    const base = anim.current ? anim.current.to : el.scrollLeft;
    anim.current = { from: el.scrollLeft, to: base + dir * step, start: now, dur: reduce ? 1 : 550 };
    pauseUntil.current = now + 3000;
  };

  const arrow =
    "absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_8px_24px_-6px_rgba(15,40,70,0.45)] transition hover:bg-slate-900 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b9be0] sm:h-12 sm:w-12";

  const mask = "linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)";

  return (
    <div className="relative">
      <div
        ref={scroller}
        role="region"
        aria-label="Featured destinations"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hovering.current = true;
        }}
        onPointerLeave={() => {
          hovering.current = false;
        }}
        onFocus={() => {
          focused.current = true;
        }}
        onBlur={() => {
          focused.current = false;
        }}
        onTouchStart={() => {
          touching.current = true;
        }}
        onTouchEnd={() => {
          touching.current = false;
          pauseUntil.current = performance.now() + 1800;
        }}
        onTouchCancel={() => {
          touching.current = false;
        }}
        className="flex overflow-x-auto overflow-y-hidden py-6 [scrollbar-width:none] sm:py-8 [&::-webkit-scrollbar]:hidden"
        style={{ WebkitMaskImage: `${mask}`, maskImage: `${mask}` }}
      >
        {[0, 1, 2].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 gap-6 pr-6"
            // The middle copy (1) is the real one the visitor sees; the others are only for the endless loop.
            // They stay hoverable, but are hidden from screen readers and skipped by the Tab key.
            aria-hidden={copy !== 1 ? true : undefined}
          >
            {group.map((d, i) => (
              <div
                key={`${d.slug}-${i}`}
                data-card
                className="h-[500px] w-[270px] shrink-0 sm:h-[540px] sm:w-[330px]"
              >
                <BeachDestinationCard
                  destination={d}
                  activities={beachActivities[d.slug] ?? []}
                  onEnquire={onEnquire}
                  isClone={copy !== 1}
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => nudge(-1)}
        aria-label="Previous destinations"
        className={`${arrow} left-2 md:left-6`}
      >
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => nudge(1)}
        aria-label="Next destinations"
        className={`${arrow} right-2 md:right-6`}
      >
        <ChevronRight size={22} aria-hidden="true" />
      </button>
    </div>
  );
}

/* ============================ Things to do pieces ============================ */

function AreaList({
  destinations,
  area,
  onPick,
}: {
  destinations: HolidayDestination[];
  area: string;
  onPick: (slug: string) => void;
}) {
  const options = [
    { slug: "all", label: "All areas", sub: `${destinations.length} destinations` },
    ...destinations.map((d) => ({
      slug: d.slug,
      label: d.name,
      sub: `${d.country} · ${(beachActivities[d.slug] ?? []).length} things to do`,
    })),
  ];
  return (
    <ul role="radiogroup" aria-label="Area" className="space-y-2">
      {options.map((o) => {
        const selected = o.slug === area;
        return (
          <li key={o.slug}>
            <button
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onPick(o.slug)}
              className="flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition motion-reduce:transition-none"
              style={
                selected
                  ? { borderColor: BLUE, background: "#f1f9ff" }
                  : { borderColor: "#e2e8f0", background: "#fff" }
              }
            >
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                style={
                  selected
                    ? { borderColor: BLUE, background: BLUE, color: "#fff" }
                    : { borderColor: "#cbd5e1" }
                }
              >
                {selected && <Check size={12} strokeWidth={3} aria-hidden="true" />}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-slate-800">{o.label}</span>
                <span className="block truncate text-xs text-slate-500">{o.sub}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function AreaBlock({
  d,
  activities,
  onEnquire,
}: {
  d: HolidayDestination;
  activities: BeachActivity[];
  onEnquire: (name: string) => void;
}) {
  return (
    <article
      id={`area-${d.slug}`}
      className="overflow-hidden rounded-3xl bg-white shadow-[0_18px_44px_-18px_rgba(15,40,70,0.35)] md:grid md:grid-cols-[0.8fr_1.2fr]"
    >
      <div className="relative h-56 md:h-auto md:min-h-[320px]" style={{ background: d.fallback }}>
        <img
          src={d.image}
          alt={`${d.name}, ${d.country}`}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,44,72,0.05) 40%, rgba(14,44,72,0.75) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/85">
            {d.country}
          </p>
          <h3 className="mt-1 text-xl font-bold leading-tight">{d.name}</h3>
        </div>
      </div>

      <div className="p-5 sm:p-8">
        <h3 className="text-lg font-bold leading-tight text-slate-900 sm:text-xl">
          What you can do in {d.name}
        </h3>
        <p className="mt-1 text-sm text-slate-500">{activities.length} things to do</p>

        {activities.length > 0 ? (
          <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-6">
            {activities.map((a) => (
              <li key={a.label} className="flex flex-col items-center text-center">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-full border-2 sm:h-16 sm:w-16"
                  style={{ borderColor: BLUE, background: "#f1f9ff", color: BLUE }}
                >
                  <ActivityIcon name={a.icon} size={26} />
                </span>
                <span className="mt-2.5 text-[10px] font-extrabold uppercase leading-tight tracking-wider text-slate-800 sm:text-xs">
                  {a.label}
                </span>
                <span className="mt-1.5 h-0.5 w-5 rounded" style={{ background: BLUE }} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-sm text-slate-500">
            Activities for this destination will be added soon. Send an enquiry and we will help
            you plan.
          </p>
        )}

        <button
          onClick={() => onEnquire(d.name)}
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          Enquire Now <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

/* ================================== Page ================================== */

export default function BeachPageView({ category }: { category: HolidayCategory }) {
  const destinations = beachDestinations;
  const n = destinations.length;

  const [area, setArea] = useState("all");
  const [filterOpen, setFilterOpen] = useState(false);
  const [enquiry, setEnquiry] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", destination: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const visible = area === "all" ? destinations : destinations.filter((d) => d.slug === area);
  // Laptop view shows one destination at a time ("all" falls back to the first one)
  const desktopDest = destinations.find((d) => d.slug === area) ?? destinations[0];
  const areaLabel = area === "all" ? "All areas" : destinations.find((d) => d.slug === area)?.name ?? "All areas";

  // Lock page scroll + close on Escape while the mobile filter drawer is open
  useEffect(() => {
    if (!filterOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilterOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [filterOpen]);

  const scrollTo = (id: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const dest = form.destination || category.title;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Please enter your name, phone number and a valid email.");
      return;
    }
    setError("");
    const body = `Enquiry: ${dest}\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nDestination: ${dest}\n\nMessage: ${form.message || "-"}`;
    window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(
      `Enquiry: ${dest}`
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const input =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1b9be0] focus:outline-none";

  return (
    <main className={`${font.className} min-h-screen overflow-x-hidden bg-white text-slate-800`}>
      <style>{`
        @keyframes beachSwap { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
        .beach-swap { animation: beachSwap .5s ease both; }
        @media (prefers-reduced-motion: reduce) { .beach-swap { animation: none; } }
      `}</style>

      {/* ============================ 1. Hero ============================ */}
      <header
        className="relative h-[100svh] min-h-[560px] w-full overflow-hidden sm:min-h-[620px]"
        style={{ background: category.fallback }}
      >
        <img
          src={bannerSrc(category.image)}
          alt={category.title}
          decoding="async"
          fetchPriority="high"
          draggable={false}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,20,40,0.35) 0%, rgba(0,20,40,0.1) 35%, rgba(0,20,40,0.25) 100%)",
          }}
        />

        <div className="absolute inset-x-0 top-[30%] z-10 px-5 text-center text-white sm:top-[34%] sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] drop-shadow sm:text-lg sm:tracking-[0.35em]">
            Welcome to the
          </p>
          <h1 className="mt-1 text-[clamp(2.4rem,10vw,7.5rem)] font-extrabold uppercase leading-none tracking-wide drop-shadow-[0_4px_20px_rgba(0,0,0,0.35)]">
            {category.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-white/95 drop-shadow sm:text-sm">
            {category.intro}
          </p>
          <button
            onClick={() => scrollTo("destinations")}
            className="mt-6 rounded-full border border-white/80 px-8 py-2.5 text-xs font-medium tracking-wide transition hover:bg-white hover:text-slate-900"
          >
            Explore destinations
          </button>
        </div>

        {/* White splash edge */}
        <svg
          className="absolute -bottom-px left-0 z-20 h-[56px] w-full sm:h-[110px]"
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="#fff"
            d="M0,140 L0,82 C50,58 85,102 145,72 C190,44 225,92 285,60 C335,28 375,84 435,56 C490,22 535,88 598,60 C655,32 700,98 760,66 C820,34 862,92 922,60 C978,28 1022,86 1082,58 C1138,30 1182,90 1242,62 C1300,34 1362,84 1440,58 L1440,140 Z"
          />
          <circle cx="120" cy="40" r="4" fill="#fff" />
          <circle cx="330" cy="22" r="5" fill="#fff" />
          <circle cx="560" cy="30" r="3.5" fill="#fff" />
          <circle cx="790" cy="26" r="5" fill="#fff" />
          <circle cx="1010" cy="34" r="4" fill="#fff" />
          <circle cx="1270" cy="28" r="5" fill="#fff" />
        </svg>
      </header>

      {/* ================= 2. Featured destinations (marquee + arrows) ================= */}
      {n > 0 && (
        <section
          id="destinations"
          className="scroll-mt-6 pb-16 pt-8 md:pb-28 md:pt-10"
          style={{ background: "linear-gradient(180deg,#ffffff 0%,#eaf6fd 100%)" }}
        >
          <Reveal className="px-4 md:px-12">
            <SectionHeading
              title="Featured destinations"
              subtitle="Use the arrows or swipe to browse. Hover or touch a card to pause."
            />
          </Reveal>

          <FeaturedMarquee items={destinations} onEnquire={setEnquiry} />
        </section>
      )}

      {/* ====================== 3. Things to do ====================== */}
      {n > 0 && (
        <section
          id="activities"
          className="mx-auto max-w-[1180px] scroll-mt-6 px-4 py-16 md:px-12 md:py-28"
        >
          <Reveal>
            <SectionHeading
              title="Things to do"
              subtitle={
                <>
                  <span className="lg:hidden">Filter by area to see what you can do in each destination.</span>
                  <span className="hidden lg:inline">Choose a destination to see what you can do there.</span>
                </>
              }
            />
          </Reveal>

          {/* ---------- Laptop / desktop: destination tabs, one destination at a time ---------- */}
          <div className="hidden lg:block">
            <div
              role="tablist"
              aria-label="Destination"
              className="mb-12 flex flex-wrap justify-center gap-2"
            >
              {destinations.map((d) => {
                const selected = d.slug === desktopDest.slug;
                return (
                  <button
                    key={d.slug}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setArea(d.slug)}
                    className="shrink-0 rounded-full border px-5 py-2 text-xs font-semibold transition motion-reduce:transition-none"
                    style={
                      selected
                        ? { background: BLUE, borderColor: BLUE, color: "#fff" }
                        : { background: "#fff", borderColor: "#cbd5e1", color: "#334155" }
                    }
                  >
                    {d.name}
                  </button>
                );
              })}
            </div>

            <div
              key={desktopDest.slug}
              className="beach-swap grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]"
            >
              {/* Destination photo */}
              <div
                className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[28px] shadow-[0_26px_60px_-18px_rgba(15,40,70,0.55)]"
                style={{ background: desktopDest.fallback }}
              >
                <img
                  src={desktopDest.image}
                  alt={`${desktopDest.name}, ${desktopDest.country}`}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(14,44,72,0.6) 0%, rgba(14,44,72,0.05) 45%, rgba(14,44,72,0.3) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 top-0 p-7 text-white">
                  <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/85">
                    {desktopDest.country}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold leading-[1.05]">{desktopDest.name}</h3>
                </div>
              </div>

              {/* Activity icons */}
              <div>
                <h3 className="text-2xl font-bold leading-tight text-slate-900">
                  What you can do in {desktopDest.name}
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  {(beachActivities[desktopDest.slug] ?? []).length} things to do
                </p>

                {(beachActivities[desktopDest.slug] ?? []).length > 0 ? (
                  <ul className="mt-10 grid grid-cols-3 gap-x-6 gap-y-10">
                    {(beachActivities[desktopDest.slug] ?? []).map((a) => (
                      <li key={a.label} className="flex flex-col items-center text-center">
                        <span
                          className="flex h-20 w-20 items-center justify-center rounded-full border-2"
                          style={{ borderColor: BLUE, background: "#f1f9ff", color: BLUE }}
                        >
                          <ActivityIcon name={a.icon} size={32} />
                        </span>
                        <span className="mt-3 text-xs font-extrabold uppercase tracking-wider text-slate-800">
                          {a.label}
                        </span>
                        <span className="mt-1.5 h-0.5 w-6 rounded" style={{ background: BLUE }} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-10 text-sm text-slate-500">
                    Activities for this destination will be added soon. Send an enquiry and we will
                    help you plan.
                  </p>
                )}

                <button
                  onClick={() => setEnquiry(desktopDest.name)}
                  className="mt-12 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-slate-700"
                >
                  Enquire about {desktopDest.name} <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* ---------- Mobile / tablet: area filter button + sidebar drawer ---------- */}
          <div className="lg:hidden">
            <div className="mb-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setFilterOpen(true)}
                aria-haspopup="dialog"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-[#1b9be0] hover:text-[#1b9be0]"
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                Filter
              </button>
              <p className="min-w-0 truncate text-xs text-slate-500">
                Showing: <span className="font-semibold text-slate-800">{areaLabel}</span>
              </p>
            </div>

            <div key={area} className="beach-swap space-y-8">
              {visible.map((d) => (
                <AreaBlock
                  key={d.slug}
                  d={d}
                  activities={beachActivities[d.slug] ?? []}
                  onEnquire={setEnquiry}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile filter drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${filterOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!filterOpen}
        ref={(el) => {
          if (!el) return;
          if (filterOpen) el.removeAttribute("inert");
          else el.setAttribute("inert", "");
        }}
      >
        <div
          onClick={() => setFilterOpen(false)}
          className={`absolute inset-0 bg-slate-900/50 transition-opacity duration-300 motion-reduce:transition-none ${
            filterOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Filter by area"
          className={`absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 motion-reduce:transition-none ${
            filterOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-slate-800">
              Filter by area
            </p>
            <button
              type="button"
              onClick={() => setFilterOpen(false)}
              aria-label="Close filter"
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <AreaList
              destinations={destinations}
              area={area}
              onPick={(slug) => {
                setArea(slug);
                setFilterOpen(false);
                setTimeout(() => scrollTo("activities"), 80);
              }}
            />
          </div>
          <div className="border-t border-slate-200 p-5">
            <button
              type="button"
              onClick={() => {
                setFilterOpen(false);
                setTimeout(() => scrollTo("activities"), 80);
              }}
              className="w-full rounded-2xl bg-slate-900 py-3.5 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Show {visible.length} {visible.length === 1 ? "destination" : "destinations"}
            </button>
          </div>
        </aside>
      </div>
      {enquiry && <EnquiryModal destination={enquiry} onClose={() => setEnquiry(null)} />}
    </main>
  );
}