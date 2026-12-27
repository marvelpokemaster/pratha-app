"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { Article } from "@/lib/api";
import { pickFallbackImage } from "@/lib/images";
import { SafeImage } from "@/components/pratha/SafeImage";

interface TrendingArticlesSectionProps {
  articles: Article[];
}

export function TrendingArticlesSection({ articles }: TrendingArticlesSectionProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollNext = () => {
    scrollerRef.current?.scrollBy({ left: 380, behavior: "smooth" });
  };

  if (articles.length === 0) return null;

  return (
    <section className="py-12 page-x flex flex-col gap-6">
      {/* Header matching Utsav */}
      <div className="flex flex-col gap-2 md:items-center md:text-center">
        <h2 className="font-[var(--font-poppins)] text-[18px] leading-[26px] md:text-[26px] md:leading-[34px] font-semibold text-[#fff8ed]">
          <span className="text-[#641923]">Trending topics</span> on Pratha
        </h2>
        <div className="hidden sm:flex flex-wrap items-center justify-center gap-4">
          <p className="font-[var(--font-quicksand)] text-[16px] leading-[24px] font-medium text-[#795b54]">
            Read more about Hindu stories &amp; rituals
          </p>
          <Link
            href="/gyan?tab=articles"
            className="inline-flex items-center gap-1 font-[var(--font-poppins)] text-[15px] font-medium text-[#641923] hover:underline"
          >
            View All Blogs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Carousel on desktop, vertical stack on mobile */}
      <div className="relative">
        <div
          ref={scrollerRef}
          className="flex flex-col md:flex-row gap-5 md:overflow-x-auto no-scrollbar pb-2 pt-1"
        >
          {articles.slice(0, 6).map((art, idx) => (
            <Link
              key={art.id}
              href="/gyan?tab=articles"
              className="group w-full md:w-sm md:min-w-[340px] shrink-0 overflow-hidden rounded-[16px] bg-white shadow-card-raised hover:shadow-card-raised-hover hover:scale-[1.02] transition-all duration-200 flex flex-col"
            >
              <div className="aspect-[48/25] w-full overflow-hidden bg-[#26070d]/60 border-y border-[#e8b84f]/15">
                <SafeImage
                  src={art.coverImageUrl}
                  fallbackSrc={pickFallbackImage(`${art.title} ${art.category || ""}`, idx, "article")}
                  alt={art.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <h3 className="line-clamp-2 font-[var(--font-poppins)] text-[15px] md:text-[16px] leading-[22px] font-semibold text-[#4a171b]">
                  {art.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#795b54]">
                  <span className="capitalize">{art.level || "Guide"}</span>
                  <span>•</span>
                  <span className="rounded-full border border-[#e7c7a1] bg-[#26070d]/50 border-y border-[#e8b84f]/15 px-2.5 py-0.5 font-[var(--font-poppins)] text-[11px] font-medium text-[#795b54]">
                    {art.category || "Dharmik Gyan"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Right Floating Arrow on Desktop */}
        {articles.length > 3 && (
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Scroll articles right"
            className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-[#e7c7a1] bg-white text-[#4a171b] shadow-md hover:bg-[#4a171b] hover:text-white transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Mobile View All Blogs link */}
      <div className="sm:hidden text-center">
        <Link
          href="/gyan?tab=articles"
          className="inline-flex items-center gap-1 font-[var(--font-poppins)] text-[14px] font-semibold text-[#641923]"
        >
          View All Blogs
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
