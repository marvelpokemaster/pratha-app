"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  ChevronRight,
  Flame,
  Gift,
  Landmark,
  Sun,
  Sunset,
} from "lucide-react";
import type { Festival, Mantra, SevaCampaign, Temple } from "@/lib/api";
import { computePanchang } from "@/lib/panchang";
import { pickFallbackImage } from "@/lib/images";
import { SafeImage } from "@/components/pratha/SafeImage";

interface DiscoverySectionsProps {
  temples: Temple[];
  festivals: Festival[];
  sevaCampaigns: SevaCampaign[];
  mantras: Mantra[];
}

export function DiscoverySections({
  temples,
  festivals,
  sevaCampaigns,
  mantras,
}: DiscoverySectionsProps) {
  const todayPanchang = useMemo(() => computePanchang(new Date(), "Mumbai"), []);

  const rows = [
    {
      key: "panchang",
      title: "Panchang",
      description:
        "Check today's Tithi, Nakshatra, Yoga, Karana, Rahu Kaal, and Abhijit Muhurat across 30 Indian cities to plan your daily prayers and auspicious timings.",
      cta: "Get Panchang",
      href: "/panchang?tab=daily",
      imageUrl: undefined,
      accent: "from-[#f8e8cf] via-[#fff4df] to-[#e8b84f]/35",
      customVisual: (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#26070d] via-[#4a1017] to-[#641923] p-6 text-white">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-[var(--font-poppins)] text-[11px] font-semibold text-[#e8b84f]">
              <Calendar className="h-3.5 w-3.5" /> Today · {todayPanchang.city}
            </span>
            <span className="text-[11px] text-white/80">{todayPanchang.paksha}</span>
          </div>
          <div>
            <p className="font-[var(--font-poppins)] text-xl md:text-2xl font-semibold">
              {todayPanchang.dateLabel}
            </p>
            <p className="mt-1 text-xs text-white/80">{todayPanchang.vaar}</p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="text-[10px] uppercase text-[#e8b84f]">Tithi</p>
                <p className="font-semibold">{todayPanchang.tithi}</p>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="text-[10px] uppercase text-[#e8b84f]">Nakshatra</p>
                <p className="font-semibold">{todayPanchang.nakshatra}</p>
              </div>
              <div className="flex items-center gap-1.5 rounded-xl bg-white/10 p-2.5">
                <Sun className="h-3.5 w-3.5 text-[#e8b84f]" />
                <span>{todayPanchang.sunrise}</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-xl bg-white/10 p-2.5">
                <Sunset className="h-3.5 w-3.5 text-[#e8b84f]" />
                <span>{todayPanchang.sunset}</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "seva",
      title: "Puja & Daan Sevas",
      description:
        "Participate in Vedic pujas, temple chadhawa, Bhet offerings, and Gau Seva campaigns directly through Pratha with clear confirmation records.",
      cta: "Participate in Puja",
      href: "/bhet",
      imageUrl: sevaCampaigns.find((s) => s.imageUrl)?.imageUrl,
      fallbackUrl: pickFallbackImage("seva prasad", 0, "seva"),
      accent: "from-[#fff4df] via-[#fff4df] to-[#f8e8cf]",
      icon: Gift,
    },
    {
      key: "gyan",
      title: "Dharmik Gyan",
      description:
        "Read sacred Mantras, Aartis, and Vedic stories in Devanagari with transliteration and meaning. Copy mantras instantly for your daily japa.",
      cta: "Read Mantra, Stotra & Articles",
      href: "/gyan?tab=mantras",
      imageUrl: undefined,
      accent: "from-[#f8e8cf] to-[#fff4df]",
      customVisual: (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#fff4df] via-[#fff8ed] to-[#f8e8cf] p-6 border border-[#e7c7a1]">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#641923]/10 px-3 py-1 font-[var(--font-poppins)] text-[11px] font-semibold text-[#641923]">
            <BookOpen className="h-3.5 w-3.5" /> Sacred Library
          </span>
          <div>
            <p className="font-[var(--font-poppins)] text-lg md:text-xl font-semibold text-[#4a171b]">
              {mantras[0]?.name || "Daily Vedic Mantras"}
            </p>
            {mantras[0]?.devanagari ? (
              <p className="mt-2 rounded-xl bg-white border border-[#e7c7a1] p-3 text-sm font-medium text-[#26070d]">
                {mantras[0].devanagari}
              </p>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-[#795b54]">
                Explore authentic mantras, deity chants, and Dharmik articles curated on Pratha.
              </p>
            )}
          </div>
        </div>
      ),
    },
    {
      key: "festivals",
      title: "Festivals",
      description:
        "Stay aligned with Hindu festivals, fasting dates, and upcoming temple celebrations. Know the significance, timings, and rituals for every sacred occasion.",
      cta: "Explore Festivals",
      href: "/panchang?tab=festivals",
      imageUrl: festivals.find((f) => f.imageUrl)?.imageUrl,
      fallbackUrl: pickFallbackImage("festival diya", 0, "festival"),
      accent: "from-[#e8b84f]/35 via-[#fff4df] to-[#f8e8cf]",
      icon: Flame,
    },
    {
      key: "temples",
      title: "Temples of India",
      description:
        "Explore partnered temples on Pratha with presiding deities, locations, darshan timings, and embedded live temple streams.",
      cta: "Know about Temples",
      href: "/gyan?tab=temples",
      imageUrl: temples.find((t) => t.imageUrl)?.imageUrl,
      fallbackUrl: pickFallbackImage("temple gopuram", 0, "temple"),
      accent: "from-[#fff4df] via-[#f5e7d2] to-[#e8b84f]/25",
      icon: Landmark,
    },
  ];

  return (
    <section className="py-12 md:py-16 page-x">
      <div className="mb-10 md:mb-12 flex flex-col gap-2 md:items-center md:text-center">
        <h2 className="font-[var(--font-poppins)] text-[18px] leading-[26px] md:text-[26px] md:leading-[34px] font-semibold text-[#4a171b]">
          A guide through your{" "}
          <span className="text-[#641923]">Dharmik Yatra</span>
        </h2>
        <p className="hidden sm:block font-[var(--font-quicksand)] text-[16px] leading-[24px] font-medium text-[#795b54]">
          Everything for daily devotion, temple rituals, and spiritual wisdom in one place.
        </p>
      </div>

      {/* 5 Alternating Horizontal 2-Column Rows (Exact Utsav Pattern) */}
      <div className="flex flex-col gap-10 md:gap-14">
        {rows.map((row, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <div
              key={row.key}
              className={`flex flex-col gap-6 md:items-center md:gap-10 lg:gap-14 ${
                isReversed ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              {/* Image / Visual Block */}
              <div
                className={`w-full md:w-[448px] md:h-[280px] shrink-0 aspect-[4/3] overflow-hidden rounded-2xl shadow-card-raised bg-gradient-to-br ${row.accent}`}
              >
                {row.customVisual ? (
                  row.customVisual
                ) : (
                  <SafeImage
                    src={row.imageUrl}
                    fallbackSrc={row.fallbackUrl || pickFallbackImage(row.title, idx, "puja")}
                    alt={row.title}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              {/* Text Block */}
              <div className="max-w-2xl flex-1">
                <h3 className="inline-block font-[var(--font-poppins)] text-[18px] md:text-[22px] font-semibold bg-gradient-to-r from-[#641923] to-[#96611c] bg-clip-text text-transparent">
                  {row.title}
                </h3>
                <p className="mt-2.5 font-[var(--font-quicksand)] text-[15px] md:text-[16px] leading-[24px] md:leading-[26px] font-medium text-[#795b54]">
                  {row.description}
                </p>
                <div className="mt-5">
                  <Link
                    href={row.href}
                    className="inline-flex items-center gap-1.5 rounded-3xl border border-[#4a171b] bg-white pr-2.5 pl-4 py-2 md:px-5 font-[var(--font-poppins)] text-[13px] md:text-[14px] font-semibold text-[#4a171b] hover:bg-[#4a171b] hover:text-white transition-colors"
                  >
                    <span>{row.cta}</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
