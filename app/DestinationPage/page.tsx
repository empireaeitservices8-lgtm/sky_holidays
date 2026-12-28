"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import { destinationPackages } from "./packages";

const heading = Playfair_Display({ subsets: ["latin"], weight: ["500", "600"], display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

/* ---------------- Data ---------------- */
interface Destination {
  id: string;
  name: string;
  country: string;
  city?: string;
  heroImage: string;
  cardImage: string;
  description: string;
  packageSlug: string;
  startingPrice: string;
  durationRange: string;
  packageCount: number;
  searchText: string;
}

const DISPLAY_ORDER = [
  "kenya",
  "kazakhstan",
  "azerbaijan",
  "maldives",
  "japan",
  "bali",
  "thailand",
  "vietnam",
  "uzbekistan",
  "georgia",
  "sri-lanka",
];

const featuredDestinations: Destination[] = destinationPackages
  .map((d) => ({
    id: d.slug,
    name: d.name,
    country: d.country,
    city: d.city,
    heroImage: d.heroImage,
    cardImage: d.cardImage,
    description: d.tagline,
    packageSlug: d.slug,
    startingPrice: d.startingPrice,
    durationRange: d.durationRange,
    packageCount: d.packages.length,
    searchText: [
      d.name,
      d.country,
      d.city,
      d.tagline,
      ...d.packages.flatMap((p) => [p.title, p.city]),
    ]
      .join(" ")
      .toLowerCase(),
  }))
  .sort((a, b) => DISPLAY_ORDER.indexOf(a.id) - DISPLAY_ORDER.indexOf(b.id));

const destinations: Destination[] = featuredDestinations;

const AUTO_CHANGE_MS = 2000; // background changes automatically every 2 seconds


/* ---------------- Tiny inline icons ---------------- */
type IconProps = { size?: number; className?: string; fill?: boolean };
const Svg = ({ size = 20, className, fill, children }: IconProps & { children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{children}</svg>
);
const PinIcon = (p: IconProps) => <Svg {...p}><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></Svg>;
const SearchIcon = (p: IconProps) => <Svg {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Svg>;
const HeartIcon = (p: IconProps) => <Svg {...p}><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" /></Svg>;

/* ---------------- Search panel (destination only) ---------------- */
interface SearchParams { destination: string }

function SearchPanel({ query, setQuery, onSearch }: { query: string; setQuery: (v: string) => void; onSearch: (p: SearchParams) => void }) {
  const [open, setOpen] = useState(false);

  const suggestions = destinations.filter((d) =>
    (d.searchText ?? `${d.name} ${d.country} ${d.city ?? ""}`.toLowerCase()).includes(query.toLowerCase())
  );
  const label = "block text-[10px] font-semibold uppercase tracking-widest text-white/80";
  const field = "flex flex-1 items-center gap-3 px-4 py-2.5";

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSearch({ destination: query }); }}
      className="mx-auto w-full max-w-2xl rounded-3xl border border-white/50 bg-black/40 p-2 text-white shadow-[0_10px_40px_rgba(0,0,0,0.45)] ring-1 ring-black/30 backdrop-blur-xl md:rounded-full"
    >
      <div className="flex flex-col divide-y divide-white/25 md:flex-row md:items-center md:divide-x md:divide-y-0">
        <div className="relative flex-1 text-left">
          <label className={field}>
            <PinIcon size={22} className="shrink-0" />
            <span className="w-full">
              <span className={label}>Destination</span>
              <input value={query} onChange={(e) => setQuery(e.target.value)} onFocus={() => setOpen(true)}
                onBlur={() => setTimeout(() => setOpen(false), 150)} placeholder="Where to?" autoComplete="off"
                className="w-full bg-transparent text-base font-medium outline-none placeholder:text-white" />
            </span>
          </label>
          {open && suggestions.length > 0 && (
            <ul className="absolute left-2 right-2 top-full z-40 mt-2 max-h-64 overflow-auto rounded-2xl border border-white/30 bg-black/80 backdrop-blur-xl">
              {suggestions.map((d) => (
                <li key={d.id}>
                  <button type="button" onMouseDown={() => { setQuery(d.name); setOpen(false); onSearch({ destination: d.name }); }} className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-white/15">
                    <span>
                      {d.name}, <span className="text-white/70">{d.city && d.city !== d.name ? d.city : d.country}</span>
                    </span>
                    {d.startingPrice && (
                      <span className="text-xs font-medium text-[#F07850]">{d.startingPrice}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="p-2 md:pl-3 md:pr-1">
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F07850] px-8 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0">
            <SearchIcon size={18} /> Search
          </button>
        </div>
      </div>
    </form>
  );
}

/* ---------------- Card ---------------- */
function Card({ d, active, favorite, onSelect, onFavorite }: { d: Destination; active: boolean; favorite: boolean; onSelect: (id: string) => void; onFavorite: (id: string) => void }) {
  const [src, setSrc] = useState(d.cardImage);

  const cardInner = (
    <>
      <Image src={src} alt="" fill sizes="(min-width:1024px) 15vw, (min-width:640px) 30vw, 45vw" draggable={false} onError={() => setSrc(d.heroImage)} className="object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent transition-opacity group-hover:from-black/90" />
      {d.packageCount && d.packageCount > 1 && (
        <span className="absolute left-2 top-2 rounded-full bg-[#F07850]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
          {d.packageCount} Packages
        </span>
      )}
      <div className="absolute bottom-3 left-3 right-3 text-left text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
        <p className={`${heading.className} text-lg leading-tight`}>{d.name}</p>
        <p className="text-xs text-white/90">
          {d.city && d.city !== d.name ? `${d.city} · ${d.country}` : d.country}
        </p>
        {d.startingPrice && d.durationRange && (
          <p className="mt-1.5 flex flex-wrap items-center justify-between gap-1 text-[11px] font-medium">
            <span className="text-[#F5EFE7]">{d.startingPrice}</span>
            <span className="text-white/75">{d.durationRange}</span>
          </p>
        )}
      </div>
    </>
  );

  const cardClass = `group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border-2 shadow-lg transition duration-300 hover:-translate-y-1 hover:scale-[1.03] ${active ? "border-white ring-2 ring-white/70" : "border-white/30"}`;

  return (
    <div className="relative">
      {d.packageSlug ? (
        <Link
          href={`/DestinationPage/${d.packageSlug}`}
          onMouseEnter={() => onSelect(d.id)}
          aria-label={`View ${d.name} tour packages`}
          className={cardClass}
        >
          {cardInner}
        </Link>
      ) : (
        <div
          role="button" tabIndex={0} aria-pressed={active} aria-label={`${d.name}, ${d.country}`}
          onClick={() => onSelect(d.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect(d.id)}
          className={cardClass}
        >
          {cardInner}
        </div>
      )}
      <button type="button" aria-label={favorite ? "Remove from wishlist" : "Add to wishlist"}
        onClick={(e) => { e.stopPropagation(); onFavorite(d.id); }}
        className={`absolute right-2 top-2 z-10 rounded-full bg-black/25 p-1.5 backdrop-blur transition hover:bg-black/45 ${favorite ? "text-[#F07850]" : "text-white"}`}>
        <HeartIcon size={18} fill={favorite} />
      </button>
    </div>
  );
}

/* ---------------- Page component ---------------- */
export default function DestinationPage() {
  const router = useRouter();
  const [activeId, setActiveId] = useState(destinations[0].id);
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  const active = destinations.find((d) => d.id === activeId)!;
  const activeIndex = destinations.findIndex((d) => d.id === activeId);
  // Only keep previous / active / next hero images mounted (keeps the page light with many destinations)
  const n = destinations.length;
  const mounted = new Set([destinations[(activeIndex + n - 1) % n].id, activeId, destinations[(activeIndex + 1) % n].id]);

  // Auto-change the background like a carousel. Restarts after a manual click so it gets a full interval.
  useEffect(() => {
    const t = setTimeout(() => {
      const i = destinations.findIndex((d) => d.id === activeId);
      setActiveId(destinations[(i + 1) % destinations.length].id);
    }, AUTO_CHANGE_MS);
    return () => clearTimeout(t);
  }, [activeId]);

  const select = (id: string) => {
    setActiveId(id);
    setQuery(destinations.find((d) => d.id === id)!.name);
  };

  const toggleFavorite = (id: string) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const handleSearch = (p: SearchParams) => {
    const q = p.destination.trim().toLowerCase();
    if (!q) {
      document.getElementById("destination-discovery")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const pkgMatch = featuredDestinations.find(
      (d) =>
        (d.searchText ?? "").includes(q) ||
        d.id.toLowerCase().includes(q)
    );
    if (pkgMatch?.packageSlug) {
      router.push(`/DestinationPage/${pkgMatch.packageSlug}`);
      return;
    }

    const otherMatch = destinations.find(
      (d) => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q)
    );
    if (otherMatch) setActiveId(otherMatch.id);
    document.getElementById("destination-discovery")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={`${body.className} relative isolate text-white [clip-path:inset(0)]`}>
      {/* Fixed background: stays in place while the content scrolls over it.
          The section's clip-path keeps it from covering the layout footer below. */}
      <div className="fixed inset-0 -z-10 bg-neutral-900">
        {destinations.filter((d) => mounted.has(d.id)).map((d) => (
          <Image
            key={d.id}
            src={d.heroImage}
            alt={d.id === activeId ? `${d.name}, ${d.country}` : ""}
            aria-hidden={d.id !== activeId}
            fill
            sizes="100vw"
            quality={75}
            priority={d.id === destinations[0].id}
            className={`object-cover object-center transition-opacity duration-1000 ease-in-out ${d.id === activeId ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {/* Readability: dark gradient + soft dark spot behind the centre text */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.45),transparent_70%)]" />
      </div>

      <style>{`
        @keyframes riseIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Hero content (scrolls up over the fixed background) */}
      <div className="relative z-20 mx-auto flex min-h-[85vh] w-full max-w-7xl flex-col justify-center px-4 pb-10 pt-28 text-center sm:px-6 sm:pt-36">
        <h1 className={`${heading.className} text-3xl font-medium leading-tight tracking-tight [animation:riseIn_0.9s_ease-out_both] [text-shadow:0_4px_30px_rgba(0,0,0,0.7)] sm:text-5xl md:text-6xl lg:text-7xl`}>
          Where Will You Go Next?
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white [animation:riseIn_0.9s_0.15s_ease-out_both] [text-shadow:0_2px_14px_rgba(0,0,0,0.8)] sm:text-lg">
          The world is vast, beautiful, and waiting. Let&rsquo;s make your next journey unforgettable.
        </p>
        <p className="mx-auto mt-3 max-w-xl rounded-full bg-black/35 px-4 py-1.5 text-sm text-white backdrop-blur [animation:riseIn_0.9s_0.25s_ease-out_both]" aria-live="off">
          Featuring {active.name}, {active.country} — {active.description}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 [animation:riseIn_0.9s_0.3s_ease-out_both]">
          <button
            onClick={() => document.getElementById("destination-discovery")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-full bg-[#F5EFE7] px-9 py-3.5 font-medium text-[#1f1a16] shadow-xl transition hover:-translate-y-0.5 hover:scale-105"
          >
            Explore Destinations
          </button>
          {active.packageSlug && (
            <Link
              href={`/DestinationPage/${active.packageSlug}`}
              className="rounded-full bg-[#F07850] px-8 py-3.5 font-semibold text-white shadow-xl transition hover:-translate-y-0.5 hover:brightness-110"
            >
              View {active.name} Package
            </Link>
          )}
        </div>
        <div className="relative z-30 mt-8 [animation:riseIn_0.9s_0.45s_ease-out_both]">
          <SearchPanel query={query} setQuery={setQuery} onSearch={handleSearch} />
        </div>
      </div>

      {/* Cards: glass panel so they stay visible on any photo */}
      <div id="destination-discovery" className="relative z-10 mx-auto w-full max-w-[1400px] scroll-mt-24 px-4 pb-12 sm:px-8">
        <div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-6">
            {destinations.map((d) => (
              <Card key={d.id} d={d} active={d.id === activeId} favorite={favorites.includes(d.id)} onSelect={select} onFavorite={toggleFavorite} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
