"use client";

import { ExternalLink, Gift, HeartHandshake } from "lucide-react";

export default function BhetPage() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-[#e7c7a1] bg-[#fff8ed] p-8 text-center shadow-2xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#641923] to-[#26070d] text-[#f4c85b] shadow-md">
          <HeartHandshake className="h-7 w-7" />
        </div>

        <p className="mt-5 font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-widest text-[#b77a28]">
          Dedicated Donations Portal
        </p>

        <h1 className="mt-1 font-[var(--font-inria)] text-3xl font-bold text-[#4a171b]">
          Seva &amp; Donations
        </h1>

        <p className="mt-3 font-[var(--font-quicksand)] text-sm leading-relaxed text-[#795b54]">
          We do not collect donations inside this app. To support Gaushalas,
          elderly care, elephant care, and sacred seva initiatives, please visit
          our official donations portal on{" "}
          <strong className="text-[#4a171b]">pratha.life</strong>.
        </p>

        <a
          href="https://pratha.life"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-7 py-3.5 font-[var(--font-poppins)] text-sm font-semibold text-[#26070d] shadow-md hover:brightness-105 transition-all"
        >
          <Gift className="h-4 w-4" />
          Open pratha.life
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
