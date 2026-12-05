/* eslint-disable @next/next/no-img-element */
import type { HolidayDestination } from "@/data/holidays";

interface Props {
  destination: HolidayDestination;
  onEnquire: (name: string) => void;
}

export default function DestinationCard({ destination: d, onEnquire }: Props) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.8)]">
      <div className="relative aspect-[4/3] overflow-hidden" style={{ background: d.fallback }}>
        <img
          src={d.image}
          alt={`${d.name}, ${d.country}`}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold" title={d.name}>
            {d.name}
          </h3>
          <p className="text-xs text-white/60">{d.country}</p>
        </div>
        <button
          onClick={() => onEnquire(d.name)}
          className="shrink-0 rounded-full border border-white/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition hover:bg-white hover:text-black"
        >
          Enquire Now
        </button>
      </div>
    </article>
  );
}