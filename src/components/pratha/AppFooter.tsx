"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PANCHANG_CITIES } from "@/lib/panchang";

const POPULAR_OFFERINGS = [
  { label: "Special Pujas", href: "/puja" },
  { label: "Bhet & Seva", href: "/bhet" },
  { label: "Siddha Store", href: "/store" },
  { label: "Daily Panchang", href: "/panchang?tab=daily" },
  { label: "Monthly Panchang", href: "/panchang?tab=monthly" },
  { label: "Festivals & Events", href: "/panchang?tab=festivals" },
  { label: "Daily Rashifal", href: "/rashifal" },
  { label: "Dharmik Articles", href: "/gyan?tab=articles" },
  { label: "Mantra Library", href: "/gyan?tab=mantras" },
  { label: "Sacred Temples", href: "/gyan?tab=temples" },
  { label: "Live Darshan", href: "/gyan?tab=darshan" },
];

export function AppFooter() {
  const [cityOpen, setCityOpen] = useState(true);
  const [pujaOpen, setPujaOpen] = useState(false);

  return (
    <footer className="relative isolate overflow-hidden bg-[#5a0c20] text-white mt-auto">
      {/* Top 1px orange-to-red gradient rule */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#ff9800] to-[#ff5757]"
      />

      {/* Ambient decorative layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-black/40 to-black/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 footer-jaali-bg opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#ff9800]/15 blur-3xl"
      />
      {/* Subtle Top-Right Lotus/Mandala Outline Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute -top-10 -right-10 h-64 w-64 text-[#ffd27a]/10"
      >
        <circle cx="120" cy="120" r="105" stroke="currentColor" strokeWidth="1" />
        <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="120" cy="120" r="46" stroke="currentColor" strokeWidth="1" />
        <path
          d="M120 15C135 55 155 85 225 120C155 155 135 185 120 225C105 185 85 155 15 120C85 85 105 55 120 15Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M120 42C142 82 158 98 198 120C158 142 142 158 120 198C98 158 82 142 42 120C82 98 98 82 120 42Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative page-x pt-12 pb-6">
        {/* Top Pipe-Separated SEO Link Lists (Accordions on Mobile) */}
        <div className="space-y-6 border-b border-white/10 pb-8">
          {/* Panchang for your City */}
          <div>
            <button
              type="button"
              onClick={() => setCityOpen((v) => !v)}
              className="flex w-full items-center justify-between text-left font-[var(--font-poppins)] text-[14px] font-semibold text-white md:cursor-default"
            >
              <span>Panchang for your City</span>
              <ChevronDown
                className={`h-4 w-4 text-white/70 transition-transform md:hidden ${
                  cityOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`mt-3 flex-wrap gap-x-2 gap-y-1.5 text-[12px] leading-relaxed text-white/60 ${
                cityOpen ? "flex" : "hidden md:flex"
              }`}
            >
              {PANCHANG_CITIES.map((city, idx) => (
                <span key={city} className="inline-flex items-center gap-2">
                  <Link
                    href={`/panchang?city=${encodeURIComponent(city)}`}
                    className="hover:text-white transition-colors"
                  >
                    {city}
                  </Link>
                  {idx < PANCHANG_CITIES.length - 1 && (
                    <span className="text-white/25">|</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Explore Pratha */}
          <div>
            <button
              type="button"
              onClick={() => setPujaOpen((v) => !v)}
              className="flex w-full items-center justify-between text-left font-[var(--font-poppins)] text-[14px] font-semibold text-white md:cursor-default"
            >
              <span>Explore Pratha Offerings</span>
              <ChevronDown
                className={`h-4 w-4 text-white/70 transition-transform md:hidden ${
                  pujaOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`mt-3 flex-wrap gap-x-2 gap-y-1.5 text-[12px] leading-relaxed text-white/60 ${
                pujaOpen ? "flex" : "hidden md:flex"
              }`}
            >
              {POPULAR_OFFERINGS.map((item, idx) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                  {idx < POPULAR_OFFERINGS.length - 1 && (
                    <span className="text-white/25">|</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Pratha"
                className="h-10 w-10 rounded-xl bg-white/10 p-1 object-contain"
              />
              <span className="font-[var(--font-poppins)] text-2xl font-semibold text-white">
                Pratha
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/70">
              Authentic Vedic pujas, Bhet &amp; Chadhawa, daily Panchang,
              Rashifal, and Dharmik knowledge — powered directly by Pratha.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-[var(--font-poppins)] text-[14px] font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-white/70">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Visit Pratha
                </Link>
              </li>
              <li>
                <Link href="/puja" className="hover:text-white transition-colors">
                  More Pujas
                </Link>
              </li>
              <li>
                <Link href="/bhet" className="hover:text-white transition-colors">
                  Bhet &amp; Seva
                </Link>
              </li>
              <li>
                <Link href="/store" className="hover:text-white transition-colors">
                  Siddha Store
                </Link>
              </li>
              <li>
                <Link href="/panchang?tab=daily" className="hover:text-white transition-colors">
                  Today&apos;s Panchang
                </Link>
              </li>
            </ul>
          </div>

          {/* Spiritual Library */}
          <div>
            <h3 className="font-[var(--font-poppins)] text-[14px] font-semibold text-white">
              Dharmik Library
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-white/70">
              <li>
                <Link href="/gyan?tab=articles" className="hover:text-white transition-colors">
                  Read Articles
                </Link>
              </li>
              <li>
                <Link href="/gyan?tab=mantras" className="hover:text-white transition-colors">
                  Mantra Library
                </Link>
              </li>
              <li>
                <Link href="/gyan?tab=temples" className="hover:text-white transition-colors">
                  Sacred Temples
                </Link>
              </li>
              <li>
                <Link href="/gyan?tab=darshan" className="hover:text-white transition-colors">
                  Live Darshan
                </Link>
              </li>
              <li>
                <Link href="/rashifal" className="hover:text-white transition-colors">
                  Daily Rashifal
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-[var(--font-poppins)] text-[14px] font-semibold text-white">
              Devotee Account
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-white/70">
              <li>
                <Link href="/profile" className="hover:text-white transition-colors">
                  Sign In / Register
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-white transition-colors">
                  My Puja Bookings
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-white transition-colors">
                  Family &amp; Gotra Details
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[12px] text-white/60">
          <p>© {new Date().getFullYear()} Pratha (Sattva). All rights reserved.</p>
          <p>Secured with Supabase Auth &amp; PostgreSQL RLS.</p>
        </div>
      </div>

      {/* Oversized Subtle Watermark Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center leading-none"
      >
        <p className="font-[var(--font-poppins)] text-[clamp(4.5rem,18vw,14rem)] font-bold tracking-tight text-white/[0.06] -mb-4 sm:-mb-8">
          Pratha
        </p>
      </div>
    </footer>
  );
}
