"use client";

import { useRef, useState } from "react";
import { MapPin } from "lucide-react";
import type { Puja } from "@/lib/api";
import { pickFallbackImage } from "@/lib/images";
import { SafeImage } from "@/components/pratha/SafeImage";

interface MobileFeaturedCarouselProps {
  pujas: Puja[];
  onSelectPuja: (puja: Puja) => void;
}

export function MobileFeaturedCarousel({
  pujas,
  onSelectPuja,
}: MobileFeaturedCarouselProps) {
  const [active, setActive] = useState(0);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const items = pujas.filter((p) => p.isFeatured).slice(0, 6);
  const list = items.length > 0 ? items : pujas.slice(0, 6);

  if (list.length === 0) return null;

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth = (el.firstElementChild as HTMLElement).offsetWidth + 12;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActive(Math.max(0, Math.min(list.length - 1, idx)));
  };

  return (
    <section className="md:hidden bg-[#fffaf2] pt-5 pb-4">
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4"
      >
        {list.map((puja, idx) => (
          <div
            key={puja.id}
            onClick={() => onSelectPuja(puja)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectPuja(puja);
              }
            }}
            className="relative w-[84vw] max-w-[330px] shrink-0 snap-center aspect-[4/3] overflow-hidden rounded-2xl bg-[#1a1310] shadow-card-raised"
          >
            <SafeImage
              src={puja.imageUrl}
              fallbackSrc={pickFallbackImage(`${puja.title} ${puja.templeName}`, idx, "puja")}
              alt={puja.title}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
            />
            <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-3">
              <div className="min-w-0 text-white">
                <p className="truncate font-[var(--font-poppins)] text-[15px] font-semibold leading-snug">
                  {puja.title}
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-white/85">
                  <MapPin className="h-3 w-3 shrink-0 text-[#ffd27a]" />
                  <span className="truncate">{puja.templeName}</span>
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] px-3.5 py-1.5 font-[var(--font-poppins)] text-[11px] font-semibold text-white shadow-sm">
                Book this Puja
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="mt-3 flex items-center justify-center gap-1.5">
        {list.map((puja, idx) => (
          <button
            key={puja.id}
            type="button"
            aria-label={`View featured puja ${idx + 1}`}
            onClick={() => {
              setActive(idx);
              const el = scrollerRef.current;
              const card = el?.children[idx] as HTMLElement | undefined;
              if (el && card) {
                el.scrollTo({ left: card.offsetLeft - 16, behavior: "smooth" });
              }
            }}
            className={`h-1.5 rounded-full transition-all ${
              idx === active ? "w-5 bg-[#ff9800]" : "w-1.5 bg-[#d1d5db]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
