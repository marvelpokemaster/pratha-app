"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { RASHIFAL_LIST, type RashiItem } from "@/lib/panchang";

export default function RashifalPage() {
  const [active, setActive] = useState<RashiItem>(RASHIFAL_LIST[0]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-r from-[#26070d] via-[#4a1017] to-[#641923] p-8 text-white shadow-lg">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#e8b84f]">
          <Sparkles className="h-3.5 w-3.5" /> Daily Vedic Astrology
        </span>
        <h1 className="mt-1 font-[var(--font-inria)] text-3xl font-bold sm:text-4xl">
          Daily Rashifal
        </h1>
        <p className="mt-2 text-sm text-[#f8e8cf]">
          Select your Rashi (zodiac sign) to view today&apos;s guidance, auspicious
          color, lucky number, and spiritual remedy.
        </p>
      </div>

      <div className="mt-8 grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-6">
        {RASHIFAL_LIST.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setActive(r)}
            className={`rounded-2xl border p-3 text-center transition-all ${
              active.id === r.id
                ? "border-[#641923] bg-[#641923] text-[#fff4df] shadow-md"
                : "border-[#e7c7a1] bg-[#fffaf1] text-[#4a171b] hover:border-[#b77a28]"
            }`}
          >
            <div className="text-2xl">{r.symbol}</div>
            <div className="mt-1 text-xs font-bold">{r.sanskrit}</div>
            <div className="text-[10px] opacity-80 truncate">
              {r.english.split(" ")[0]}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-3xl border border-[#e7c7a1] bg-[#fffaf1] p-7 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e7c7a1] pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#b77a28]">
              {active.dates}
            </p>
            <h2 className="font-[var(--font-inria)] text-3xl font-bold text-[#4a171b]">
              {active.symbol} {active.english} — {active.sanskrit}
            </h2>
          </div>
          <div className="flex gap-3">
            <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] px-4 py-2 text-center">
              <p className="text-[10px] uppercase tracking-wider text-[#947871]">
                Lucky Color
              </p>
              <p className="text-sm font-bold text-[#641923]">
                {active.luckyColor}
              </p>
            </div>
            <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] px-4 py-2 text-center">
              <p className="text-[10px] uppercase tracking-wider text-[#947871]">
                Lucky Number
              </p>
              <p className="text-sm font-bold text-[#641923]">
                {active.luckyNumber}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#b77a28]">
              Today&apos;s Guidance
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4a171b]">
              {active.prediction}
            </p>
          </div>
          <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff4df] p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#641923]">
              Recommended Vedic Remedy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4a171b]">
              {active.remedy}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
