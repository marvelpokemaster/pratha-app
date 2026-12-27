"use client";

import { useRef, useState } from "react";
import { Quote } from "lucide-react";

const EXISTING_TESTIMONIALS = [
  {
    quote:
      "Booking our family puja on Pratha was seamless. Receiving the confirmation reference right away gave complete peace of mind.",
    name: "Vinod Bhadane",
    location: "Dhule, Maharashtra",
    initials: "VB",
  },
  {
    quote:
      "The daily Panchang and Mantra library have become part of our morning routine at home.",
    name: "Anita Behera",
    location: "Khordha, Odisha",
    initials: "AB",
  },
  {
    quote:
      "Thoughtfully curated temple offerings and clear guidance for gotra and nakshatra sankalpa.",
    name: "Santosh Shetty",
    location: "Thane, Maharashtra",
    initials: "SS",
  },
];

export function TestimonialsSection() {
  const [activeDot, setActiveDot] = useState(0);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollToIndex = (idx: number) => {
    setActiveDot(idx);
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
    }
  };

  return (
    <section className="py-12 page-x flex flex-col gap-6 lg:gap-10">
      {/* Header — on mobile subtitle sits above H2 matching Utsav */}
      <div className="flex flex-col-reverse sm:flex-col gap-1.5 md:items-center md:text-center">
        <h2 className="font-[var(--font-poppins)] text-[18px] leading-[26px] md:text-[26px] md:leading-[34px] font-semibold text-[#fff8ed]">
          What <span className="text-[#641923]">Devotees</span> say about Pratha?
        </h2>
        <p className="font-[var(--font-quicksand)] text-[14px] md:text-[16px] font-medium text-[#795b54]">
          Reflections shared by families using Pratha
        </p>
      </div>

      {/* Horizontal Snap-Scroll Carousel */}
      <div
        ref={scrollerRef}
        className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
      >
        {EXISTING_TESTIMONIALS.map((t) => (
          <figure
            key={t.name}
            className="flex w-[85%] max-w-80 md:max-w-none md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] shrink-0 snap-start flex-col justify-between gap-4 rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] p-5 md:p-7 shadow-card-raised"
          >
            <div>
              <Quote className="h-5 w-5 text-[#b77a28]" />
              <blockquote className="mt-3 line-clamp-6 font-[var(--font-quicksand)] text-[14px] md:text-[15px] leading-[22px] md:leading-[24px] font-medium text-[#4a171b]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
            </div>

            <figcaption className="flex items-center gap-3 border-t border-[#e7c7a1] pt-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f6cf6b] to-[#e0a838] font-[var(--font-poppins)] text-[13px] font-semibold text-[#26070d]">
                {t.initials}
              </div>
              <div className="min-w-0">
                <p className="truncate font-[var(--font-poppins)] text-[14px] font-semibold text-[#4a171b]">
                  {t.name}
                </p>
                <p className="truncate font-[var(--font-quicksand)] text-[12px] font-medium text-[#795b54]">
                  {t.location}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2">
        {EXISTING_TESTIMONIALS.map((t, idx) => (
          <button
            key={t.name}
            type="button"
            aria-label={`View testimonial ${idx + 1}`}
            onClick={() => scrollToIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              activeDot === idx ? "w-6 bg-[#b77a28]" : "w-2 bg-[#d9c5b2]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
