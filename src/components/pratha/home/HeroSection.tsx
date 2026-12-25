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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fce4ec] via-[#fdf4e7] to-[#fffaf2] pt-16">
      {/* Decorative top-right blurred orange orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -top-20 right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-[#ffc46b]/25 blur-3xl"
      />

      <div className="relative page-x py-8 md:py-12 lg:py-0 lg:min-h-[664px] flex items-center">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-16">
          {/* Left Column */}
          <div className="py-2 lg:py-12">
            {/* Trust Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ff9800]/20 bg-white/70 px-3 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff9800]" />
              <span className="font-[var(--font-poppins)] text-[11px] md:text-[12px] font-medium text-[#1a2b3c]">
                Authentic Vedic Pujas &amp; Temple Offerings on Pratha
              </span>
            </div>

            {/* H1 Headline — Poppins 600 */}
            <h1 className="mt-5 font-[var(--font-poppins)] text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] lg:text-[52px] lg:leading-[62px] font-semibold tracking-[-0.025em] text-[#1a2b3c]">
              Experience Hindu Pujas &amp; Rituals with{" "}
              <span className="text-[#c2410c]">Pratha</span>
            </h1>

            {/* Lead — Quicksand 500 */}
            <p className="mt-4 max-w-xl font-[var(--font-quicksand)] text-[15px] leading-[22px] md:text-[17px] md:leading-[26px] lg:text-[18px] lg:leading-[28px] font-medium text-[#515969]">
              Offer Pujas, Watch Live Darshan &amp; receive Holy Prasad at your
              home from revered temples across India.
            </p>

            {/* CTA Row */}
            <div className="mt-7 flex flex-row flex-wrap items-center gap-3">
              <Link
                href="/puja"
                className="flex-1 sm:flex-none inline-flex min-h-11 md:min-w-54 items-center justify-center rounded-2xl bg-gradient-to-r from-[#ff9800] to-[#ea5c26] px-6 py-3.5 font-[var(--font-poppins)] text-[14px] md:text-[15px] font-semibold text-white shadow-sm hover:brightness-105 transition-all whitespace-nowrap"
              >
                <span className="sm:hidden">Book Puja</span>
                <span className="hidden sm:inline">Participate in Puja</span>
              </Link>
              <Link
                href="/bhet"
                className="flex-1 sm:flex-none inline-flex min-h-11 md:min-w-54 items-center justify-center gap-2 rounded-2xl border border-[#1a2b3c] bg-white px-6 py-3.5 font-[var(--font-poppins)] text-[14px] md:text-[15px] font-semibold text-[#1a2b3c] hover:bg-[#1a2b3c] hover:text-white transition-colors whitespace-nowrap"
              >
                <Smartphone className="h-4 w-4 hidden sm:inline" />
                <span>Offer Bhet &amp; Seva</span>
              </Link>
            </div>

            {/* 4-Column Stat Grid */}
            <div className="mt-8 grid grid-cols-3 md:grid-cols-4 gap-3">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`rounded-[16px] border border-[#ff9800]/15 bg-white/70 p-3 md:p-3.5 backdrop-blur-sm ${
                    idx === 3 ? "hidden md:block" : ""
                  }`}
                >
                  <p className="font-[var(--font-poppins)] text-[18px] md:text-[22px] font-semibold leading-tight text-[#1a2b3c]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 font-[var(--font-quicksand)] text-[11px] md:text-[12px] font-medium leading-tight text-[#515969]">
                    {stat.label}
                  </p>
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
                      className="overflow-hidden rounded-[16px] border border-[#f2eee8] bg-[#1a1310] shadow-sm aspect-[4/5] relative shrink-0"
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
                      className="overflow-hidden rounded-[16px] border border-[#f2eee8] bg-[#1a1310] shadow-sm aspect-[4/5] relative shrink-0"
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
