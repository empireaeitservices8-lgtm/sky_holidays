/* eslint-disable @next/next/no-img-element */
import { flagSrc, VISA_ORIGIN, type VisaDestination } from "@/data/visas";

interface Props {
  visa: VisaDestination;
  onEnquire: (slug: string) => void;
}

export default function VisaCard({ visa, onEnquire }: Props) {
  return (
    <button
      type="button"
      onClick={() => onEnquire(visa.slug)}
      aria-label={`Visa enquiry for ${visa.country}, from ${VISA_ORIGIN}`}
      className="group w-full rounded-2xl border border-[#e6dcc6] bg-white p-3 text-left shadow-[0_10px_30px_-16px_rgba(70,50,15,0.4)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-16px_rgba(70,50,15,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5a623] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* Flag */}
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#ece4d2] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
        {/* Shown only if the flag image fails to load */}
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center text-2xl font-bold uppercase tracking-widest text-neutral-500"
        >
          {visa.code}
        </span>
        <img
          src={flagSrc(visa.code, 160)}
          srcSet={`${flagSrc(visa.code, 160)} 1x, ${flagSrc(visa.code, 320)} 2x`}
          alt={`Flag of ${visa.country}`}
          width={160}
          height={107}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Text + arrow */}
      <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-0.5">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-neutral-900 sm:text-base" title={visa.country}>
            {visa.country}
          </h3>
          <p className="text-xs text-neutral-600">From {VISA_ORIGIN}</p>
        </div>
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-sm text-white transition duration-300 group-hover:translate-x-1 group-hover:bg-[#f5a623] group-hover:text-black motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        >
          →
        </span>
      </div>
    </button>
  );
}