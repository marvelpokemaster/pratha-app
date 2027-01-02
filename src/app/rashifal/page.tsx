"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { RASHIFAL_LIST, type RashiItem } from "@/lib/panchang";

export default function RashifalPage() {
  const [active, setActive] = useState<RashiItem>(RASHIFAL_LIST[0]);

  return (
    <div className="min-h-screen bg-[#fffaf2] pb-12">
      <div className="bg-gradient-to-b from-[#fce4ec] via-[#fdf4e7] to-[#fffaf2] pt-6 pb-5">
        <div className="page-x">
          <span className="inline-flex items-center gap-1.5 font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#c2410c]">
            <Sparkles className="h-3.5 w-3.5" /> Daily Vedic Astrology
          </span>
          <h1 className="mt-1 font-[var(--font-poppins)] text-[22px] sm:text-[28px] font-semibold text-[#1a2b3c]">
            Daily <span className="text-[#c2410c]">Rashifal</span>
          </h1>
          <p className="mt-1 font-[var(--font-quicksand)] text-[14px] sm:text-[15px] font-medium text-[#515969]">
            Select your Rashi to view today&apos;s guidance, lucky color, number, and Vedic remedy.
          </p>
        </div>
      </div>

      <div className="page-x pt-3">
        <div className="grid gap-2.5 grid-cols-3 sm:grid-cols-4 md:grid-cols-6">
          {RASHIFAL_LIST.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActive(r)}
              className={`flex flex-col items-center rounded-2xl border p-3 text-center transition-all ${
                active.id === r.id
                  ? "border-transparent bg-gradient-to-br from-[#ff9800] to-[#ea5c26] text-white shadow-sm"
                  : "border-[#f2eee8] bg-white text-[#1a2b3c] shadow-2xs hover:border-[#ff9800]"
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full font-[var(--font-poppins)] text-base font-bold ${
                  active.id === r.id
                    ? "bg-white/20 text-white"
                    : "bg-[#fdf4e7] text-[#c2410c]"
                }`}
              >
                {r.english.slice(0, 2).toUpperCase()}
              </div>
              <div className="mt-2 font-[var(--font-poppins)] text-xs font-semibold">
                {r.sanskrit}
              </div>
              <div className="text-[10px] opacity-80 truncate">
                {r.english.split(" ")[0]}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-[#f2eee8] bg-white p-5 sm:p-7 shadow-card-raised">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f2eee8] pb-5">
            <div>
              <p className="font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#c2410c]">
                {active.dates}
              </p>
              <h2 className="font-[var(--font-poppins)] text-2xl sm:text-3xl font-semibold text-[#1a2b3c]">
                {active.english} — {active.sanskrit}
              </h2>
            </div>
            <div className="flex gap-3">
              <div className="rounded-2xl border border-[#f2eee8] bg-[#fffaf2] px-4 py-2 text-center">
                <p className="font-[var(--font-poppins)] text-[10px] uppercase tracking-wider text-[#515969]">
                  Lucky Color
                </p>
                <p className="font-[var(--font-poppins)] text-sm font-semibold text-[#c2410c]">
                  {active.luckyColor}
                </p>
              </div>
              <div className="rounded-2xl border border-[#f2eee8] bg-[#fffaf2] px-4 py-2 text-center">
                <p className="font-[var(--font-poppins)] text-[10px] uppercase tracking-wider text-[#515969]">
                  Lucky Number
                </p>
                <p className="font-[var(--font-poppins)] text-sm font-semibold text-[#c2410c]">
                  {active.luckyNumber}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#f2eee8] bg-[#fffaf2] p-5">
              <h3 className="font-[var(--font-poppins)] text-xs font-semibold uppercase tracking-wider text-[#c2410c]">
                Today&apos;s Guidance
              </h3>
              <p className="mt-2 font-[var(--font-quicksand)] text-sm leading-relaxed text-[#1a2b3c]">
                {active.prediction}
              </p>
            </div>
            <div className="rounded-2xl border border-orange-200 bg-[#fdf4e7] p-5">
              <h3 className="font-[var(--font-poppins)] text-xs font-semibold uppercase tracking-wider text-[#c2410c]">
                Recommended Vedic Remedy
              </h3>
              <p className="mt-2 font-[var(--font-quicksand)] text-sm leading-relaxed text-[#1a2b3c]">
                {active.remedy}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
