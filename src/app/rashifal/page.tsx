"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { RASHIFAL_LIST, type RashiItem } from "@/lib/panchang";

export default function RashifalPage() {
  const [active, setActive] = useState<RashiItem>(RASHIFAL_LIST[0]);

  return (
    <div className="min-h-screen bg-transparent pb-12">
      <div className="bg-gradient-to-br from-[#4f0d18]/90 via-[#380912]/80 to-transparent border-b border-[#e8b84f]/15 pt-6 pb-5">
        <div className="page-x">
          <span className="inline-flex items-center gap-1.5 font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#f4c85b]">
            <Sparkles className="h-3.5 w-3.5" /> Daily Vedic Astrology
          </span>
          <h1 className="mt-1 font-[var(--font-poppins)] text-[22px] sm:text-[28px] font-bold text-[#fff8ed]">
            Daily <span className="text-[#f4c85b]">Rashifal</span>
          </h1>
          <p className="mt-1 font-[var(--font-quicksand)] text-[14px] sm:text-[15px] font-medium text-[#795b54]">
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
              className={`rounded-2xl border p-3 text-center transition-all ${
                active.id === r.id
                  ? "border-transparent bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] text-[#26070d] shadow-sm"
                  : "border-[#e7c7a1] bg-white text-[#4a171b] shadow-2xs hover:border-[#b77a28]"
              }`}
            >
              <div className="text-2xl">{r.symbol}</div>
              <div className="mt-1 font-[var(--font-poppins)] text-xs font-semibold">
                {r.sanskrit}
              </div>
              <div className="text-[10px] opacity-80 truncate">
                {r.english.split(" ")[0]}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-[#e7c7a1] bg-white p-5 sm:p-7 shadow-card-raised">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e7c7a1] pb-5">
            <div>
              <p className="font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#f4c85b]">
                {active.dates}
              </p>
              <h2 className="font-[var(--font-poppins)] text-2xl sm:text-3xl font-semibold text-[#4a171b]">
                {active.symbol} {active.english} — {active.sanskrit}
              </h2>
            </div>
            <div className="flex gap-3">
              <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] px-4 py-2 text-center">
                <p className="font-[var(--font-poppins)] text-[10px] uppercase tracking-wider text-[#795b54]">
                  Lucky Color
                </p>
                <p className="font-[var(--font-poppins)] text-sm font-semibold text-[#641923]">
                  {active.luckyColor}
                </p>
              </div>
              <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] px-4 py-2 text-center">
                <p className="font-[var(--font-poppins)] text-[10px] uppercase tracking-wider text-[#795b54]">
                  Lucky Number
                </p>
                <p className="font-[var(--font-poppins)] text-sm font-semibold text-[#641923]">
                  {active.luckyNumber}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] p-5">
              <h3 className="font-[var(--font-poppins)] text-xs font-semibold uppercase tracking-wider text-[#641923]">
                Today&apos;s Guidance
              </h3>
              <p className="mt-2 font-[var(--font-quicksand)] text-sm leading-relaxed text-[#4a171b]">
                {active.prediction}
              </p>
            </div>
            <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff4df] p-5">
              <h3 className="font-[var(--font-poppins)] text-xs font-semibold uppercase tracking-wider text-[#641923]">
                Recommended Vedic Remedy
              </h3>
              <p className="mt-2 font-[var(--font-quicksand)] text-sm leading-relaxed text-[#4a171b]">
                {active.remedy}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
