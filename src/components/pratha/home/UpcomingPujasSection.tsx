"use client";

import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import type { Puja } from "@/lib/api";
import { pickFallbackImage } from "@/lib/images";
import { SafeImage } from "@/components/pratha/SafeImage";

interface UpcomingPujasSectionProps {
  pujas: Puja[];
  loading: boolean;
  onSelectPuja: (puja: Puja) => void;
}

export function UpcomingPujasSection({
  pujas,
  loading,
  onSelectPuja,
}: UpcomingPujasSectionProps) {
  return (
    <section className="py-12 page-x flex flex-col gap-6">
      {/* Header matching Utsav */}
      <div className="flex flex-col gap-2 md:items-center md:text-center">
        <h2 className="font-[var(--font-poppins)] text-[18px] leading-[26px] md:text-[26px] md:leading-[34px] font-semibold text-[#fff8ed]">
          Upcoming <span className="text-[#641923]">Special</span> Pujas on Pratha
        </h2>
        <div className="hidden sm:flex flex-wrap items-center justify-center gap-4">
          <p className="font-[var(--font-quicksand)] text-[16px] leading-[24px] font-medium text-[#795b54]">
            Offer your Puja to get Blessings &amp; Prasad delivered home.
          </p>
          <Link
            href="/puja"
            className="inline-flex items-center gap-1 font-[var(--font-poppins)] text-[15px] font-medium text-[#641923] hover:underline"
          >
            View All Pujas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Cards Row (horizontal scroll on desktop, stacked on mobile) */}
      {loading ? (
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-[420px] min-w-[288px] md:min-w-[332px] rounded-[16px] bg-[#e7c7a1] animate-pulse shrink-0"
            />
          ))}
        </div>
      ) : pujas.length === 0 ? (
        <div className="rounded-[16px] border border-[#e7c7a1] bg-[#fff8ed] p-10 text-center text-sm text-[#795b54]">
          No published pujas found yet. Visit the Puja page to refresh.
        </div>
      ) : (
        <div className="flex flex-col gap-6 md:flex-row md:overflow-x-auto no-scrollbar pb-2">
          {pujas.map((puja, idx) => (
            <article
              key={puja.id}
              className="group w-full md:min-w-[332px] md:max-w-[360px] shrink-0 overflow-clip rounded-[16px] drop-shadow-md hover:drop-shadow-xl transition-all duration-200 flex flex-col"
              style={{ backgroundColor: "#070904" }}
            >
              {/* Top 4:3 Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a1310]">
                <SafeImage
                  src={puja.imageUrl}
                  fallbackSrc={pickFallbackImage(`${puja.title} ${puja.templeName}`, idx, "puja")}
                  alt={puja.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {puja.isFeatured && (
                  <span className="absolute right-3 bottom-3 rounded-full bg-black/55 px-2.5 py-0.5 font-[var(--font-poppins)] text-[10px] font-medium text-white backdrop-blur-xs">
                    Popular
                  </span>
                )}
              </div>

              {/* Inner White Card inside Dark #070904 frame */}
              <div className="flex flex-1 flex-col p-1" style={{ backgroundColor: "#070904" }}>
                <div className="flex flex-1 flex-col justify-between gap-2 rounded-2xl bg-white px-3.5 pt-3.5 pb-1">
                  <div>
                    <h4 className="line-clamp-2 md:line-clamp-1 font-[var(--font-quicksand)] text-[13px] md:text-[14px] font-semibold bg-gradient-to-r from-[#4a1017] to-[#26070d] bg-clip-text text-transparent">
                      ● {puja.offeringKind ? puja.offeringKind.replaceAll("_", " ") : "Sacred Puja Offering"}
                    </h4>

                    <h3 className="mt-1 line-clamp-2 font-[var(--font-poppins)] text-[15px] md:text-[16px] leading-[22px] font-semibold text-[#4a171b]">
                      {puja.title}
                    </h3>

                    <div className="mt-2.5 space-y-1 font-[var(--font-quicksand)] text-[13px] md:text-[14px] font-medium text-[#795b54]">
                      <p className="flex items-center gap-1.5 line-clamp-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#641923]" />
                        <span className="truncate">{puja.templeName}</span>
                      </p>
                      {puja.durationStr && (
                        <p className="flex items-center gap-1.5 line-clamp-1">
                          <Calendar className="h-3.5 w-3.5 shrink-0 text-[#641923]" />
                          <span className="truncate">{puja.durationStr}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-2 flex items-center justify-between border-t border-[#e7c7a1] py-2.5">
                    <div>
                      <p className="font-[var(--font-inria)] text-[18px] font-bold leading-none text-[#4a171b]">
                        {puja.priceRupees === 0
                          ? "Free Seva"
                          : `₹${puja.priceRupees.toLocaleString("en-IN")}`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectPuja(puja)}
                      className="rounded-2xl bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-6 py-2 font-[var(--font-poppins)] text-[13px] font-semibold text-[#26070d] hover:brightness-105 transition-all"
                    >
                      Book Puja
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Mobile View All Pujas link below cards */}
      <div className="sm:hidden text-center">
        <Link
          href="/puja"
          className="inline-flex items-center gap-1 font-[var(--font-poppins)] text-[14px] font-semibold text-[#641923]"
        >
          View All Pujas
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
