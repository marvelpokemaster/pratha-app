"use client";

import Link from "next/link";
import { Smartphone } from "lucide-react";
import type { Article, Puja, Temple } from "@/lib/api";
import { pickFallbackImage, PRATHA_IMAGES } from "@/lib/images";
import { SafeImage } from "@/components/pratha/SafeImage";

interface HeroSectionProps {
  pujas: Puja[];
  temples: Temple[];
  articles: Article[];
  mantraCount: number;
  cityCount: number;
  loading: boolean;
}

const HERO_MARQUEE_FALLBACK = [
  { title: "Sacred Temple Aarti", subtitle: "Daily Vedic Rituals", fallback: PRATHA_IMAGES.aarti },
  { title: "Ancient Stone Temples", subtitle: "Partnered Shrines", fallback: PRATHA_IMAGES.temple },
  { title: "Vedic Havan & Homam", subtitle: "Personalized Sankalpa", fallback: PRATHA_IMAGES.havan },
  { title: "Rudrabhishekam Seva", subtitle: "Jyotirlinga Offerings", fallback: PRATHA_IMAGES.shiva },
  { title: "Holy Prasad & Bhet", subtitle: "Delivered to Home", fallback: PRATHA_IMAGES.prasad },
  { title: "Festival Deep Daan", subtitle: "Auspicious Celebrations", fallback: PRATHA_IMAGES.festival },
];

export function HeroSection({
  pujas,
  temples,
  articles,
  mantraCount,
  cityCount,
  loading,
}: HeroSectionProps) {
  const realItems = [
    ...pujas.slice(0, 4).map((p, idx) => ({
      title: p.title,
      subtitle: p.templeName,
      imageUrl: p.imageUrl,
      fallback: pickFallbackImage(`${p.title} ${p.templeName}`, idx, "puja"),
    })),
    ...temples.slice(0, 4).map((t, idx) => ({
      title: t.name,
      subtitle: t.deity || "Sacred Temple",
      imageUrl: t.imageUrl,
      fallback: pickFallbackImage(`${t.name} ${t.deity || ""}`, idx, "temple"),
    })),
  ];

  const sourceList =
    realItems.length >= 4 ? realItems : HERO_MARQUEE_FALLBACK;
  const colA = sourceList.filter((_, i) => i % 2 === 0);
  const colB = sourceList.filter((_, i) => i % 2 === 1);
  const colALoop = [...colA, ...colA];
  const colBLoop = [...colB, ...colB];

  const stats = [
    {
      value: loading ? "—" : `${pujas.length}`,
      label: "Published Pujas",
    },
    {
      value: loading ? "—" : `${temples.length}`,
      label: "Partner Temples",
    },
    {
      value: `${cityCount}`,
      label: "Panchang Cities",
    },
    {
      value: loading ? "—" : `${articles.length + mantraCount}`,
      label: "Articles & Mantras",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#520d1a] via-[#3a0a13] to-[#26070d] text-[#fff8ed] border-b border-[#e8b84f]/15">
      {/* Decorative top-right warm gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -top-24 right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-[#e8b84f]/15 blur-3xl"
      />

      <div className="relative page-x py-10 md:py-14 lg:py-0 lg:min-h-[640px] flex items-center">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-16">
          {/* Left Column */}
          <div className="py-2 lg:py-12">
            {/* Trust Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e8b84f]/35 bg-[#3d0b14]/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f4c85b]" />
              <span className="font-[var(--font-poppins)] text-[11px] md:text-[12px] font-medium text-[#f4c85b] tracking-wide">
                AUTHENTIC VEDIC PUJAS &amp; TEMPLE OFFERINGS
              </span>
            </div>

            {/* H1 Headline — Inria Serif / Poppins */}
            <h1 className="mt-5 font-[var(--font-inria)] text-[32px] leading-[40px] md:text-[44px] md:leading-[52px] lg:text-[54px] lg:leading-[62px] font-bold tracking-[-0.02em] text-[#fff8ed]">
              Experience Hindu Pujas &amp; Rituals with{" "}
              <span className="text-[#f4c85b]">Pratha</span>
            </h1>

            {/* Lead — Quicksand */}
            <p className="mt-4 max-w-xl font-[var(--font-quicksand)] text-[15px] leading-[22px] md:text-[17px] md:leading-[26px] lg:text-[18px] lg:leading-[28px] font-medium text-[#e5cbba]">
              Offer Pujas, Watch Live Darshan &amp; receive Holy Prasad at your
              home from revered temples across India.
            </p>

            {/* CTA Row — Luminous Gold Pill */}
            <div className="mt-7 flex flex-row flex-wrap items-center gap-3">
              <Link
                href="/puja"
                className="flex-1 sm:flex-none inline-flex min-h-11 md:min-w-52 items-center justify-center rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-7 py-3 font-[var(--font-poppins)] text-[14px] md:text-[15px] font-semibold text-[#26070d] shadow-md hover:brightness-105 transition-all whitespace-nowrap"
              >
                <span className="sm:hidden">Book Puja</span>
                <span className="hidden sm:inline">Participate in Puja</span>
              </Link>
              <Link
                href="/bhet"
                className="flex-1 sm:flex-none inline-flex min-h-11 md:min-w-48 items-center justify-center gap-2 rounded-full border border-[#e8b84f]/40 bg-[#3a0a12]/80 px-6 py-3 font-[var(--font-poppins)] text-[14px] md:text-[15px] font-semibold text-[#fff4df] hover:bg-[#4f0e19] hover:border-[#f4c85b] transition-colors whitespace-nowrap"
              >
                <Smartphone className="h-4 w-4 text-[#f4c85b]" />
                <span>Offer Bhet</span>
              </Link>
            </div>

            {/* Stats Row */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 max-w-2xl">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-[#e8b84f]/20 bg-[#26070d]/60 px-4 py-3 backdrop-blur-xs"
                >
                  <p className="font-[var(--font-poppins)] text-[20px] md:text-[24px] font-bold text-[#f4c85b]">
                    {s.value}
                  </p>
                  <p className="text-[11px] text-[#e5cbba]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 2-Column Infinite Vertical Photo Marquee (Desktop only) */}
          <div className="hidden lg:block relative h-[560px] xl:h-[600px] overflow-hidden hero-marquee-mask">
            <div className="grid grid-cols-2 gap-5 h-full">
              {/* Column A — scrolls up */}
              <div className="overflow-hidden">
                <div className="animate-marquee-y-up flex flex-col gap-5">
                  {colALoop.map((item, idx) => (
                    <div
                      key={`colA-${idx}`}
                      className="overflow-hidden rounded-[16px] border border-[#e7c7a1] bg-[#1a1310] shadow-sm aspect-[4/5] relative shrink-0"
                    >
                      <SafeImage
                        src={item.fallback}
                        fallbackSrc={PRATHA_IMAGES.aarti}
                        alt={item.title}
                        loading="eager"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3.5 text-white">
                        <p className="line-clamp-1 font-[var(--font-poppins)] text-[13px] font-semibold">
                          {item.title}
                        </p>
                        <p className="line-clamp-1 text-[11px] text-white/85">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column B — scrolls down */}
              <div className="overflow-hidden">
                <div className="animate-marquee-y-down flex flex-col gap-5">
                  {colBLoop.map((item, idx) => (
                    <div
                      key={`colB-${idx}`}
                      className="overflow-hidden rounded-[16px] border border-[#e7c7a1] bg-[#1a1310] shadow-sm aspect-[4/5] relative shrink-0"
                    >
                      <SafeImage
                        src={item.fallback}
                        fallbackSrc={PRATHA_IMAGES.temple}
                        alt={item.title}
                        loading="eager"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3.5 text-white">
                        <p className="line-clamp-1 font-[var(--font-poppins)] text-[13px] font-semibold">
                          {item.title}
                        </p>
                        <p className="line-clamp-1 text-[11px] text-white/85">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
