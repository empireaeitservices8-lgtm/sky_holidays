"use client";

/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { ENQUIRY_EMAIL, WHATSAPP_NUMBER, type HolidayCategory } from "@/data/holidays";

const field =
  "w-full border-0 border-b border-white/30 bg-transparent px-0 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#f5a623] focus:outline-none focus:ring-0";

export default function RequestSection({ category }: { category: HolidayCategory }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    destination: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const dest = form.destination || category.title;

  const text = () =>
    `Enquiry: ${dest}\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nDestination: ${dest}\n\nMessage: ${form.message || "-"}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Please enter your name, phone number and a valid email.");
      return;
    }
    setError("");
    window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(
      `Enquiry: ${dest}`
    )}&body=${encodeURIComponent(text())}`;
    setSent(true);
  };

  return (
    <section
      id="enquire"
      className="relative flex min-h-[640px] items-center overflow-hidden px-4 py-20 md:px-10"
      style={{ background: category.fallback }}
    >
      <img
        src={category.image.replace("w=1600", "w=2000")}
        alt=""
        loading="lazy"
        decoding="async"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
        className="absolute inset-0 h-full w-full scale-105 object-cover object-center blur-[2px]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #050505 0%, rgba(5,5,5,0.55) 35%, rgba(5,5,5,0.7) 100%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1280px]">
        <div className="w-full max-w-md rounded-2xl border border-white/25 bg-white/10 p-6 backdrop-blur-md sm:p-8">
          <h2 className="text-xl leading-snug sm:text-2xl">
            Want to join us,
            <br />
            but still have questions?
          </h2>
          <p className="mt-4 text-sm text-white/80">Leave a request</p>

          {sent ? (
            <p className="mt-5 text-sm leading-relaxed text-white/80">
              Your email app should have opened with your request ready to send. Press send there
              to finish.
            </p>
          ) : (
            <form onSubmit={submit} noValidate className="mt-2 space-y-1">
              <input className={field} placeholder="Your name" value={form.name} onChange={set("name")} autoComplete="name" />
              <input className={field} type="tel" placeholder="Phone number" value={form.phone} onChange={set("phone")} autoComplete="tel" />
              <input className={field} type="email" placeholder="Email" value={form.email} onChange={set("email")} autoComplete="email" />
              <select
                className={`${field} [&>option]:text-black`}
                value={form.destination}
                onChange={set("destination")}
                aria-label="Destination of interest"
              >
                <option value="">{category.title} – any destination</option>
                {category.destinations.map((d) => (
                  <option key={d.slug} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
              <input className={field} placeholder="Comment" value={form.message} onChange={set("message")} />

              {error && <p className="pt-2 text-xs text-red-300">{error}</p>}

              <div className="flex flex-wrap gap-3 pt-5">
                <button
                  type="submit"
                  className="flex-1 rounded-md bg-white py-2.5 text-sm font-medium text-black transition hover:bg-[#f5a623]"
                >
                  Send
                </button>
                {WHATSAPP_NUMBER && (
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      `Hi, I would like to enquire about ${dest}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-white/50 px-5 py-2.5 text-sm transition hover:bg-white hover:text-black"
                  >
                    WhatsApp
                  </a>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}