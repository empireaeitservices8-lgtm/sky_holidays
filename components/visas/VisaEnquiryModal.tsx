"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { ENQUIRY_EMAIL, WHATSAPP_NUMBER } from "@/data/holidays";
import { flagSrc, VISA_ORIGIN, visaDestinations } from "@/data/visas";

interface Props {
  /** slug of the country that was clicked */
  initialSlug: string;
  onClose: () => void;
}

const field =
  "w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#f5a623] focus:outline-none";

export default function VisaEnquiryModal({ initialSlug, onClose }: Props) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    nationality: "",
    residence: "",
    destination: initialSlug,
    message: "",
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const firstRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const selected = visaDestinations.find((v) => v.slug === form.destination) ?? visaDestinations[0];

  const summary = () =>
    `Visa enquiry: ${selected.country} (from ${VISA_ORIGIN})\n\nName: ${form.name}\nEmail: ${form.email}\nContact number: ${form.phone}\nNationality: ${form.nationality}\nCurrent residence: ${form.residence}\nVisa destination: ${selected.country}\n\nMessage: ${form.message || "-"}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.nationality.trim() ||
      !form.residence.trim() ||
      !/^\S+@\S+\.\S+$/.test(form.email)
    ) {
      setError("Please fill in your name, a valid email, contact number, nationality and current residence.");
      return;
    }
    setError("");
    window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(
      `Visa enquiry: ${selected.country}`
    )}&body=${encodeURIComponent(summary())}`;
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Visa enquiry for ${selected.country}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-2xl border border-white/10 bg-neutral-900 p-6 text-white sm:rounded-2xl"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={flagSrc(selected.code, 160)}
              alt=""
              width={48}
              height={32}
              className="h-8 w-12 rounded object-cover ring-1 ring-white/20"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#f5a623]">Visa Enquiry</p>
              <h3 className="text-lg font-semibold leading-tight">
                {selected.country} <span className="text-sm font-normal text-white/60">· From {VISA_ORIGIN}</span>
              </h3>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-2xl leading-none text-white/60 hover:text-white">
            ×
          </button>
        </div>

        {sent ? (
          <div className="space-y-4 text-sm leading-relaxed text-white/80">
            <p>
              Your email app should have opened with your visa enquiry ready to send. Press send
              there to complete it. If nothing opened, you can send the details on WhatsApp
              {WHATSAPP_NUMBER ? " below" : ""} or contact us directly.
            </p>
            <div className="flex flex-wrap gap-3">
              {WHATSAPP_NUMBER && (
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary())}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#f5a623] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-black hover:brightness-110"
                >
                  WhatsApp
                </a>
              )}
              <button
                onClick={onClose}
                className="rounded-full border border-white/40 px-6 py-2.5 text-xs uppercase tracking-widest hover:bg-white hover:text-black"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3" noValidate>
            <input ref={firstRef} className={field} placeholder="Customer name" value={form.name} onChange={set("name")} autoComplete="name" />
            <input className={field} type="email" placeholder="Email address" value={form.email} onChange={set("email")} autoComplete="email" />
            <input className={field} type="tel" placeholder="Contact number" value={form.phone} onChange={set("phone")} autoComplete="tel" />
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={field} placeholder="Nationality" value={form.nationality} onChange={set("nationality")} />
              <input className={field} placeholder="Current residence / country" value={form.residence} onChange={set("residence")} autoComplete="country-name" />
            </div>
            <select
              className={`${field} [&>option]:text-black`}
              value={form.destination}
              onChange={set("destination")}
              aria-label="Visa destination"
            >
              {visaDestinations.map((v) => (
                <option key={v.slug} value={v.slug}>
                  {v.country}
                </option>
              ))}
            </select>
            <textarea className={field} rows={3} placeholder="Message (optional)" value={form.message} onChange={set("message")} />
            {error && <p className="text-xs text-red-400">{error}</p>}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="submit"
                className="rounded-full bg-[#f5a623] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-black transition hover:brightness-110"
              >
                Enquire Now
              </button>
              {WHATSAPP_NUMBER && (
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hi, I would like to enquire about a ${selected.country} visa from ${VISA_ORIGIN}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/40 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest transition hover:bg-white hover:text-black"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}