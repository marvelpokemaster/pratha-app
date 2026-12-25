"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Flame,
  Gift,
  Landmark,
  MapPin,
  Sparkles,
  Star,
} from "lucide-react";
import { getArticles, getPujas, getTemples, type Article, type Puja, type Temple } from "@/lib/api";
import { PANCHANG_CITIES } from "@/lib/panchang";
import { PujaBookingModal } from "@/components/pratha/PujaBookingModal";

const HOW_IT_WORKS = [
  { step: 1, title: "Register with details", description: "Mention family members' name & gotra for your sankalpa." },
  { step: 2, title: "Get photo / video of Puja", description: "Receive sacred darshan updates directly in your Pratha account." },
  { step: 3, title: "Receive prasad at home", description: "Blessed prasad is packed and shipped directly from the temple." },
  { step: 4, title: "Share blessings with family", description: "Share prasad, mantras, and sacred moments with loved ones." },
];

const YATRA = [
  { title: "Panchang", desc: "Check daily tithi, nakshatra, yoga, Rahu Kaal & Abhijit Muhurat.", href: "/panchang", icon: Calendar },
  { title: "Bhet & Seva", desc: "Participate in sacred temple chadhawa and seva offerings.", href: "/bhet", icon: Gift },
  { title: "Siddha Store", desc: "Energized Rudraksha, Yantras, Prasad boxes, and Havan samagri.", href: "/store", icon: Flame },
  { title: "Daily Rashifal", desc: "Explore daily guidance & Vedic remedies for all 12 rashis.", href: "/rashifal", icon: Sparkles },
  { title: "Dharmik Gyan", desc: "Read sacred articles, mantras, and ancient temple traditions.", href: "/gyan", icon: BookOpen },
];

const TESTIMONIALS = [
  {
    quote: "Booking our family puja on Pratha was seamless. Receiving the confirmation reference right away gave complete peace of mind.",
    name: "Vinod Bhadane",
    location: "Dhule, Maharashtra",
  },
  {
    quote: "The daily Panchang and Mantra library have become part of our morning routine at home.",
    name: "Anita Behera",
    location: "Khordha, Odisha",
  },
  {
    quote: "Thoughtfully curated temple offerings and clear guidance for gotra and nakshatra sankalpa.",
    name: "Santosh Shetty",
    location: "Thane, Maharashtra",
  },
];

export default function HomePage() {
  const [pujas, setPujas] = useState<Puja[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [temples, setTemples] = useState<Temple[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPuja, setSelectedPuja] = useState<Puja | null>(null);

  useEffect(() => {
    Promise.allSettled([getPujas(), getArticles(), getTemples()]).then(
      ([pRes, aRes, tRes]) => {
        if (pRes.status === "fulfilled") setPujas(pRes.value);
        if (aRes.status === "fulfilled") setArticles(aRes.value);
        if (tRes.status === "fulfilled") setTemples(tRes.value);
        setLoading(false);
      }
    );
  }, []);

  const featuredPujas = pujas.slice(0, 6);
  const featuredArticles = articles.slice(0, 4);
  const featuredTemples = temples.slice(0, 4);

  return (
    <div>
      {/* Hero Section — Pratha Maroon & Gold */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#26070d] via-[#4a1017] to-[#641923] text-white">
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e8b84f]/40 bg-[#b77a28]/20 px-4 py-1.5 text-xs font-medium text-[#fff4df]">
                <Sparkles className="h-3.5 w-3.5 text-[#e8b84f]" />
                Powered by Pratha · Live Supabase Backend
              </div>
              <h1 className="font-[var(--font-inria)] text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Trusted Online Puja &amp; Prasad Delivery
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#f8e8cf] sm:text-lg">
                Offer Vedic Pujas, Bhet &amp; Chadhawa, explore daily Panchang
                &amp; Rashifal, and discover sacred temple traditions — all in
                one sanctuary.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/puja"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e8b84f] to-[#b77a28] px-7 py-3.5 text-sm font-semibold text-[#26070d] shadow-lg hover:brightness-110 transition-all"
                >
                  Participate in Puja
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/bhet"
                  className="inline-flex items-center gap-2 rounded-full border border-[#e8b84f]/50 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#fff4df] hover:bg-white/20 transition-all"
                >
                  Offer Bhet &amp; Seva
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-5 text-sm text-[#f8e8cf]">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#e8b84f]" /> Verified Temples
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#e8b84f]" /> Real Booking Refs
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#e8b84f]" /> Prasad Delivery
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm rounded-3xl border border-[#e8b84f]/30 bg-white/5 p-6 text-center backdrop-blur-sm shadow-2xl">
                <img
                  src="/logo.png"
                  alt="Pratha sacred emblem"
                  className="mx-auto h-36 w-36 object-contain drop-shadow-xl"
                />
                <p className="mt-4 font-[var(--font-inria)] text-2xl font-bold text-[#e8b84f]">
                  Pratha
                </p>
                <p className="mt-1 text-sm text-[#f8e8cf]">
                  {pujas.length > 0
                    ? `${pujas.length} Live Pujas · ${temples.length} Sacred Temples`
                    : "Sacred Traditions, Modern Devotion"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Pujas from Supabase */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#b77a28]">
              Sacred Offerings
            </span>
            <h2 className="mt-1 font-[var(--font-inria)] text-3xl font-bold text-[#4a171b] sm:text-4xl">
              Participate in Puja
            </h2>
            <p className="mt-1 text-sm text-[#795b54]">
              Live offerings loaded directly from Supabase.
            </p>
          </div>
          <Link
            href="/puja"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#641923] hover:text-[#b77a28]"
          >
            View All Pujas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-72 rounded-2xl border border-[#e7c7a1] bg-[#f5e7d2]/50 animate-pulse"
              />
            ))}
          </div>
        ) : featuredPujas.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-10 text-center text-sm text-[#795b54]">
            No published pujas found yet. Visit the Puja page to refresh.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPujas.map((puja) => (
              <div
                key={puja.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] shadow-sm transition-all hover:border-[#b77a28] hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#4a1017] to-[#26070d]">
                  {puja.imageUrl ? (
                    <img
                      src={puja.imageUrl}
                      alt={puja.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#e8b84f]/70">
                      <Flame className="h-12 w-12" />
                    </div>
                  )}
                  {puja.isFeatured && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#641923]/95 border border-[#e8b84f]/50 px-2.5 py-1 text-[11px] font-semibold text-[#fff4df]">
                      Popular
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#b77a28]">
                    {puja.offeringKind || "Sacred Puja"}
                  </span>
                  <h3 className="mt-1.5 font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                    {puja.title}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#795b54]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#b77a28]" />
                    {puja.templeName}
                  </p>
                  {puja.description && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#795b54]">
                      {puja.description}
                    </p>
                  )}
                  <div className="mt-auto pt-4 border-t border-[#e7c7a1]/60 flex items-center justify-between">
                    <span className="text-base font-bold text-[#641923]">
                      {puja.priceRupees === 0
                        ? "Free Seva"
                        : `₹${puja.priceRupees.toLocaleString("en-IN")}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPuja(puja)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#641923] px-4 py-1.5 text-xs font-semibold text-[#fff4df] hover:bg-[#b77a28] hover:text-[#26070d] transition-colors"
                    >
                      Book Puja <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="border-y border-[#e7c7a1] bg-[#f5e7d2]/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#b77a28]">
              Simple Process
            </span>
            <h2 className="mt-1 font-[var(--font-inria)] text-3xl font-bold text-[#4a171b]">
              How Pratha Puja Works
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#641923] to-[#4a1017] text-sm font-bold text-[#e8b84f]">
                  {item.step}
                </div>
                <h3 className="mt-4 font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#795b54]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dharmik Yatra */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-[var(--font-inria)] text-3xl font-bold text-[#4a171b] sm:text-4xl">
            A guide through your Dharmik Yatra
          </h2>
          <p className="mt-2 text-sm text-[#795b54]">
            Everything inside Pratha — zero external redirects.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {YATRA.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-5 shadow-sm hover:border-[#b77a28] hover:shadow-md transition-all"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f8e8cf]">
                  <Icon className="h-5 w-5 text-[#641923]" />
                </div>
                <h3 className="mt-4 font-[var(--font-inria)] text-lg font-bold text-[#4a171b] group-hover:text-[#641923]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#795b54]">
                  {item.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Temples from Supabase */}
      {featuredTemples.length > 0 && (
        <section className="border-t border-[#e7c7a1] bg-[#fffaf1] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-[var(--font-inria)] text-3xl font-bold text-[#4a171b]">
                  Sacred Temples
                </h2>
                <p className="mt-1 text-sm text-[#795b54]">
                  Explore partnered temples from Supabase.
                </p>
              </div>
              <Link
                href="/gyan?tab=temples"
                className="text-sm font-semibold text-[#641923] hover:text-[#b77a28]"
              >
                See All →
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredTemples.map((t) => (
                <Link
                  key={t.id}
                  href="/gyan?tab=temples"
                  className="overflow-hidden rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] shadow-sm hover:border-[#b77a28] transition-all"
                >
                  <div className="aspect-[16/10] bg-gradient-to-br from-[#4a1017] to-[#26070d]">
                    {t.imageUrl ? (
                      <img
                        src={t.imageUrl}
                        alt={t.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#e8b84f]/70">
                        <Landmark className="h-10 w-10" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-[var(--font-inria)] text-base font-bold text-[#4a171b]">
                      {t.name}
                    </h3>
                    {t.deity && (
                      <p className="mt-1 text-xs text-[#b77a28]">{t.deity}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="border-y border-[#e7c7a1] bg-[#f5e7d2]/40 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-[var(--font-inria)] text-3xl font-bold text-[#4a171b]">
              What Devotees Say
            </h2>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#e7c7a1] bg-[#fff4df] px-4 py-1 text-xs font-semibold text-[#641923]">
              9/10 Devotees rate Pratha 5
              <Star className="h-3.5 w-3.5 fill-[#b77a28] text-[#b77a28]" />
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-6 shadow-sm"
              >
                <div className="mb-3 flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-[#b77a28] text-[#b77a28]" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#4a171b]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="mt-4 text-sm font-semibold text-[#641923]">{t.name}</p>
                <p className="text-xs text-[#795b54]">{t.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Articles from Supabase */}
      {featuredArticles.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-[var(--font-inria)] text-3xl font-bold text-[#4a171b]">
                Dharmik Gyan
              </h2>
              <p className="mt-1 text-sm text-[#795b54]">
                Sacred articles loaded from Supabase.
              </p>
            </div>
            <Link
              href="/gyan"
              className="text-sm font-semibold text-[#641923] hover:text-[#b77a28]"
            >
              Read All →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredArticles.map((art) => (
              <Link
                key={art.id}
                href="/gyan"
                className="overflow-hidden rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] shadow-sm hover:border-[#b77a28] transition-all"
              >
                <div className="aspect-[16/10] bg-gradient-to-br from-[#641923] to-[#26070d]">
                  {art.coverImageUrl ? (
                    <img
                      src={art.coverImageUrl}
                      alt={art.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#e8b84f]/70">
                      <BookOpen className="h-10 w-10" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#b77a28]">
                    {art.category}
                  </span>
                  <h3 className="mt-1 line-clamp-2 font-[var(--font-inria)] text-base font-bold text-[#4a171b]">
                    {art.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Panchang Cities */}
      <section className="border-t border-[#e7c7a1] bg-[#f5e7d2]/60 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#641923]">
            Daily Panchang by City
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {PANCHANG_CITIES.map((city) => (
              <Link
                key={city}
                href={`/panchang?city=${encodeURIComponent(city)}`}
                className="rounded-full border border-[#e7c7a1] bg-[#fffaf1] px-3 py-1 text-xs text-[#4a171b] hover:border-[#641923] hover:text-[#641923] transition-colors"
              >
                {city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {selectedPuja && (
        <PujaBookingModal
          puja={selectedPuja}
          onClose={() => setSelectedPuja(null)}
        />
      )}
    </div>
  );
}
