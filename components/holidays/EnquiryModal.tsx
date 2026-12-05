"use client";

import { useEffect, useRef, useState } from "react";
import { ENQUIRY_EMAIL, WHATSAPP_NUMBER } from "@/data/holidays";

interface Props {
  destination: string;
  onClose: () => void;
}

const field =
  "w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#f5a623] focus:outline-none";

export default function EnquiryModal({ destination, onClose }: Props) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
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

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const text = () =>
    `Enquiry for ${destination}\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nDestination: ${destination}\n\nMessage: ${form.message || "-"}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Please enter your name, a valid email and your phone number.");
      return;
    }
    setError("");
    window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(
      `Enquiry: ${destination}`
    )}&body=${encodeURIComponent(text())}`;
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Enquire about ${destination}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-2xl border border-white/10 bg-neutral-900 p-6 text-white sm:rounded-2xl"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#f5a623]">Enquire Now</p>
            <h3 className="mt-1 text-lg font-semibold">{destination}</h3>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-2xl leading-none text-white/60 hover:text-white">
            ×
          </button>
        </div>

        {sent ? (
          <div className="space-y-4 text-sm text-white/80">
            <p>Your email app should have opened with your enquiry ready to send. Press send there to complete it.</p>
            <button onClick={onClose} className="rounded-full border border-white/40 px-5 py-2 text-xs uppercase tracking-widest hover:bg-white hover:text-black">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3" noValidate>
            <input ref={firstRef} className={field} placeholder="Your name" value={form.name} onChange={set("name")} autoComplete="name" />
            <input className={field} type="email" placeholder="Email" value={form.email} onChange={set("email")} autoComplete="email" />
            <input className={field} type="tel" placeholder="Phone number" value={form.phone} onChange={set("phone")} autoComplete="tel" />
            <input className={`${field} opacity-70`} value={destination} readOnly aria-label="Destination of interest" />
            <textarea className={field} rows={3} placeholder="Message (optional)" value={form.message} onChange={set("message")} />
            {error && <p className="text-xs text-red-400">{error}</p>}
            <div className="flex flex-wrap gap-3 pt-1">
              <button type="submit" className="rounded-full bg-[#f5a623] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-black transition hover:brightness-110">
                Send Enquiry
              </button>
              {WHATSAPP_NUMBER && (
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hi, I would like to enquire about ${destination}.`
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