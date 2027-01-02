"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import {
  getArticles,
  getFestivals,
  getMantras,
  getPujas,
  getSevaCampaigns,
  getTemples,
  type Article,
  type Festival,
  type Mantra,
  type Puja,
  type SevaCampaign,
  type Temple,
} from "@/lib/api";
import { PANCHANG_CITIES } from "@/lib/panchang";
import { PujaBookingModal } from "@/components/pratha/PujaBookingModal";
import { HeroSection } from "@/components/pratha/home/HeroSection";
import { MobileFeaturedCarousel } from "@/components/pratha/home/MobileFeaturedCarousel";
import { TrustStatsSection } from "@/components/pratha/home/TrustStatsSection";
import { UpcomingPujasSection } from "@/components/pratha/home/UpcomingPujasSection";
import { HowItWorksSection } from "@/components/pratha/home/HowItWorksSection";
import { DiscoverySections } from "@/components/pratha/home/DiscoverySections";
import { TestimonialsSection } from "@/components/pratha/home/TestimonialsSection";
import { TrendingArticlesSection } from "@/components/pratha/home/TrendingArticlesSection";

export default function HomePage() {
  const [pujas, setPujas] = useState<Puja[]>([]);
  const [temples, setTemples] = useState<Temple[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [mantras, setMantras] = useState<Mantra[]>([]);
  const [sevaCampaigns, setSevaCampaigns] = useState<SevaCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPuja, setSelectedPuja] = useState<Puja | null>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    Promise.allSettled([
      getPujas(),
      getTemples(),
      getArticles(),
      getFestivals(),
      getMantras(),
      getSevaCampaigns(),
    ]).then(([pRes, tRes, aRes, fRes, mRes, sRes]) => {
      if (pRes.status === "fulfilled") setPujas(pRes.value);
      if (tRes.status === "fulfilled") setTemples(tRes.value);
      if (aRes.status === "fulfilled") setArticles(aRes.value);
      if (fRes.status === "fulfilled") setFestivals(fRes.value);
      if (mRes.status === "fulfilled") setMantras(mRes.value);
      if (sRes.status === "fulfilled") setSevaCampaigns(sRes.value);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-[#fffaf2] overflow-hidden -mt-16 flex flex-col">
      {/* Section 0 — Hero (pink -> cream gradient + 2-col vertical marquee) */}
      <HeroSection
        pujas={pujas}
        temples={temples}
        articles={articles}
        mantraCount={mantras.length}
        cityCount={PANCHANG_CITIES.length}
        loading={loading}
      />

      {/* Section 1 — Mobile-only Featured Event Banner Carousel */}
      <MobileFeaturedCarousel
        pujas={pujas}
        onSelectPuja={(puja) => setSelectedPuja(puja)}
      />

      {/* Section 2 — Purple-to-Blue Horizontal Marquee Banner */}
      <TrustStatsSection />

      {/* Section 3 — Upcoming Special Pujas (Dark #070904 outer frame cards) */}
      <UpcomingPujasSection
        pujas={pujas}
        loading={loading}
        onSelectPuja={(puja) => setSelectedPuja(puja)}
      />

      {/* Section 4 — How to Book Puja with Pratha (Pink -> Orange gradient) */}
      <HowItWorksSection />

      {/* Section 5 — A guide through your Dharmik Yatra (5 alternating rows) */}
      <DiscoverySections
        temples={temples}
        festivals={festivals}
        sevaCampaigns={sevaCampaigns}
        mantras={mantras}
      />

      {/* Section 6 — What Devotees say about Pratha */}
      <TestimonialsSection />

      {/* Section 7 — Trending topics on Pratha */}
      <TrendingArticlesSection articles={articles} />

      {/* Floating Scroll-to-Top Button (Utsav-style) */}
      {showTop && (
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-20 md:bottom-6 right-5 md:right-6 z-50 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ea5c26] hover:bg-[#ff5757] text-white shadow-lg transition-colors"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {selectedPuja && (
        <PujaBookingModal
          puja={selectedPuja}
          onClose={() => setSelectedPuja(null)}
        />
      )}
    </div>
  );
}
