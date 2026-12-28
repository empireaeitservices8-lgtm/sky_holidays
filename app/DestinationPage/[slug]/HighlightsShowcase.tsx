"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Playfair_Display, Inter } from "next/font/google";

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
const EASE = [0.22, 1, 0.36, 1] as const;

function toHighRes(url: string) {
  if (!url.includes("images.unsplash.com")) return url;
  return url
    .replace(/([?&])w=\d+/, "$1w=1600")
    .replace(/([?&])q=\d+/, "$1q=90");
}

export default function HighlightsShowcase({
  title,
  items,
  image,
  name,
}: {
  title: string;
  items: string[];
  image: string;
  name: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [photoHovered, setPhotoHovered] = useState(false);
  const reduce = useReducedMotion();

  const shouldZoom = photoHovered || hoveredIndex !== null;

  return (
    <article
      className={`${body.className} rounded-3xl border border-white/20 bg-black/45 p-5 text-white shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-8 lg:p-10`}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-stretch lg:gap-12">
        {/* Left (40% on desktop): Arch-topped destination photo */}
        <div
          onMouseEnter={() => setPhotoHovered(true)}
          onMouseLeave={() => setPhotoHovered(false)}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-b-3xl rounded-t-full bg-neutral-900 shadow-lg lg:aspect-auto lg:min-h-[420px]"
        >
          <Image
            src={toHighRes(image)}
            alt={name}
            fill
            sizes="(min-width: 1024px) 420px, (min-width: 640px) calc(100vw - 112px), calc(100vw - 72px)"
            className="object-cover object-center transition-transform duration-700 ease-out"
            style={{
              transform: shouldZoom && !reduce ? "scale(1.06)" : "scale(1)",
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <p
            className={`${heading.className} pointer-events-none absolute inset-x-5 bottom-5 text-2xl font-medium tracking-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.75)] sm:text-3xl`}
          >
            {name}
          </p>
        </div>

        {/* Right (60% on desktop): Heading & numbered editorial list */}
        <div className="flex flex-col justify-center">
          <p
            className="text-xs font-semibold uppercase tracking-[0.22em]"
            style={{ color: ACCENT }}
          >
            Highlights
          </p>
          <h2
            className={`${heading.className} mt-2 text-2xl font-medium leading-tight text-white sm:text-3xl lg:text-4xl`}
          >
            {title}
          </h2>

          <ol
            onMouseLeave={() => setHoveredIndex(null)}
            className="mt-6 divide-y divide-white/15 border-y border-white/15"
          >
            {items.map((item, i) => {
              const isHovered = hoveredIndex === i;
              const num = String(i + 1).padStart(2, "0");

              return (
                <motion.li
                  key={i}
                  initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reduce ? 0 : 0.45,
                    delay: reduce ? 0 : i * 0.06,
                    ease: EASE,
                  }}
                  onMouseEnter={() => setHoveredIndex(i)}
                  className={`flex items-baseline gap-4 rounded-xl px-3 py-4 transition-colors duration-200 sm:gap-5 sm:px-4 ${
                    isHovered ? "bg-[#F07850]/15" : "bg-transparent"
                  }`}
                >
                  <span
                    className={`${heading.className} w-9 shrink-0 text-2xl font-medium tabular-nums leading-none transition-transform duration-300 sm:w-11 sm:text-3xl`}
                    style={{
                      color: ACCENT,
                      transform:
                        isHovered && !reduce
                          ? "translateX(6px)"
                          : "translateX(0px)",
                    }}
                    aria-hidden="true"
                  >
                    {num}
                  </span>
                  <span className="text-sm leading-relaxed text-white/85 sm:text-base">
                    {item}
                  </span>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </article>
  );
}
