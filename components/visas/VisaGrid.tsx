"use client";

import { useState } from "react";
import { visaDestinations } from "@/data/visas";
import { useReveal } from "@/components/holidays/useReveal";
import VisaCard from "./VisaCard";
import VisaEnquiryModal from "./VisaEnquiryModal";

/** Shared by the homepage section and the /visas page, so the form exists only once. */
export default function VisaGrid() {
  const [selected, setSelected] = useState<string | null>(null);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <>
      <div
        ref={ref}
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5"
      >
        {visaDestinations.map((v, i) => (
          <div
            key={v.slug}
            className={`transition-all duration-700 motion-reduce:transition-none ${
              visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: visible ? `${(i % 5) * 70 + Math.floor(i / 5) * 80}ms` : "0ms" }}
          >
            <VisaCard visa={v} onEnquire={setSelected} />
          </div>
        ))}
      </div>

      {selected && <VisaEnquiryModal initialSlug={selected} onClose={() => setSelected(null)} />}
    </>
  );
}