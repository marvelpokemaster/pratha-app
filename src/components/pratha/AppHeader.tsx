"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Calendar,
  CalendarDays,
  ChevronDown,
  Flame,
  Gift,
  HelpCircle,
  Menu,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useAuth } from "./AuthContext";
import { LANGUAGE_OPTIONS, useLanguage } from "./LanguageContext";

const NAV_LINKS = [
  { label: "Puja", href: "/puja" },
  { label: "Bhet", href: "/bhet" },
  { label: "Siddha Store", href: "/store" },
];

const PANCHANG_DROPDOWN = [
  { label: "Daily Panchang", href: "/panchang?tab=daily", icon: Calendar },
  { label: "Monthly Panchang", href: "/panchang?tab=monthly", icon: CalendarDays },
  { label: "Festivals", href: "/panchang?tab=festivals", icon: Flame },
];

const DRAWER_TILES = [
  { label: "Panchang", href: "/panchang?tab=daily", icon: Calendar },
  { label: "Rashifal", href: "/rashifal", icon: Sparkles },
  { label: "Calendar", href: "/panchang?tab=monthly", icon: CalendarDays },
  { label: "Gyan", href: "/gyan", icon: BookOpen },
  { label: "Festivals", href: "/panchang?tab=festivals", icon: Flame },
  { label: "Puja", href: "/puja", icon: Flame },
  { label: "Bhet", href: "/bhet", icon: Gift },
  { label: "Store", href: "/store", icon: ShoppingBag },
];

export function AppHeader() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { language, setLanguage } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [panchangOpen, setPanchangOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setPanchangOpen(false);
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanchangOpen(false);
        setLangOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const currentLang =
    LANGUAGE_OPTIONS.find((l) => l.code === language) ?? LANGUAGE_OPTIONS[0];

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 h-16 w-full bg-[#26070d]/95 border-b border-[#e8b84f]/20 backdrop-blur-xl shadow-top-bar text-[#fff8ed]"
      >
        <div className="page-x flex h-full items-center justify-between gap-4">
          {/* Mobile left menu button */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#fff4df] hover:bg-white/10 md:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>

          {/* Logo (centered on mobile, left on desktop) */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/logo.png"
              alt="Pratha"
              className="h-8 w-8 rounded-lg object-contain bg-[#3d0b14] p-0.5 border border-[#e8b84f]/30"
            />
            <span className="font-[var(--font-inria)] text-[22px] font-bold tracking-tight text-[#fff8ed]">
              Pratha
            </span>
          </Link>

          {/* Desktop Center Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-4 lg:gap-5 font-[var(--font-poppins)] text-[14px] lg:text-[15px] font-medium"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-1 transition-colors whitespace-nowrap ${
                  isActive(item.href)
                    ? "text-[#f4c85b]"
                    : "text-[#f2dfd0] hover:text-[#f4c85b]"
                }`}
              >
                {item.label}
                <span
                  className={`mx-auto mt-0.5 block h-0.5 rounded-full bg-[#f4c85b] transition-all duration-200 ${
                    isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}

            {/* Panchang Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setPanchangOpen(true)}
              onMouseLeave={() => setPanchangOpen(false)}
            >
              <button
                type="button"
                aria-expanded={panchangOpen}
                onClick={() => setPanchangOpen((v) => !v)}
                className={`group relative flex items-center gap-1 py-1 transition-colors whitespace-nowrap ${
                  isActive("/panchang")
                    ? "text-[#f4c85b]"
                    : "text-[#f2dfd0] hover:text-[#f4c85b]"
                }`}
              >
                <span>Panchang</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    panchangOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <span
                className={`mx-auto -mt-0.5 block h-0.5 rounded-full bg-[#f4c85b] transition-all duration-200 ${
                  isActive("/panchang") ? "w-full" : "w-0"
                }`}
              />
              {panchangOpen && (
                <div className="absolute left-0 top-full w-56 pt-2">
                  <div className="overflow-hidden rounded-xl border border-[#e7c7a1] bg-[#fff8ed] p-1.5 drop-shadow-lg">
                    {PANCHANG_DROPDOWN.map((sub) => {
                      const Icon = sub.icon;
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setPanchangOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[14px] font-medium text-[#4a171b] hover:bg-[#4a1017] hover:text-[#fff4df] transition-colors"
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{sub.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/rashifal"
              className={`group relative py-1 transition-colors whitespace-nowrap ${
                isActive("/rashifal")
                  ? "text-[#f4c85b]"
                  : "text-[#f2dfd0] hover:text-[#f4c85b]"
              }`}
            >
              Rashifal
              <span
                className={`mx-auto mt-0.5 block h-0.5 rounded-full bg-[#f4c85b] transition-all duration-200 ${
                  isActive("/rashifal") ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>

            <Link
              href="/gyan"
              className={`group relative py-1 transition-colors whitespace-nowrap ${
                isActive("/gyan")
                  ? "text-[#f4c85b]"
                  : "text-[#f2dfd0] hover:text-[#f4c85b]"
              }`}
            >
              Gyan
              <span
                className={`mx-auto mt-0.5 block h-0.5 rounded-full bg-[#f4c85b] transition-all duration-200 ${
                  isActive("/gyan") ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>

            <a
              href="https://pratha.life"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[#e8b84f]/40 bg-[#4e0d18] px-3.5 py-1 text-[13px] font-semibold text-[#f7d782] hover:bg-[#5d111e] hover:border-[#f4c85b] transition-colors whitespace-nowrap"
            >
              Seva &amp; Donations
            </a>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-6 py-1.5 font-[var(--font-poppins)] text-[14px] font-semibold text-[#26070d] shadow-sm hover:brightness-105 transition-all whitespace-nowrap"
            >
              {user ? "Account" : "Sign In"}
            </Link>

            {/* Language Selector Pill */}
            <div className="relative">
              <button
                type="button"
                aria-label="Select language"
                aria-expanded={langOpen}
                onClick={() => setLangOpen((v) => !v)}
                className="flex h-8 min-w-14 items-center justify-center gap-1 rounded-2xl border border-[#e8b84f]/30 bg-[#3d0b14] px-2.5 font-[var(--font-poppins)] text-[12px] font-semibold text-[#fff4df] hover:border-[#f4c85b] transition-colors"
              >
                <span>{currentLang.short}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#f4c85b]" />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full w-40 pt-2">
                  <div className="overflow-hidden rounded-xl border border-[#e7c7a1] bg-[#fff8ed] p-1.5 drop-shadow-lg">
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => {
                          setLanguage(opt.code);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 font-[var(--font-poppins)] text-[13px] font-medium transition-colors ${
                          language === opt.code
                            ? "bg-[#4a1017] text-[#f4c85b]"
                            : "text-[#4a171b] hover:bg-[#f8e8cf]"
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="text-[11px] opacity-75">{opt.short}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer (Utsav-style) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[200] md:hidden">
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          />
          <aside className="relative flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-white shadow-2xl">
            {/* Close Button */}
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <img
                  src="/logo.png"
                  alt="Pratha"
                  className="h-7 w-7 rounded-lg bg-[#26070d] p-0.5 object-contain"
                />
                <span className="font-[var(--font-poppins)] text-lg font-semibold text-[#4a171b]">
                  Pratha
                </span>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 text-[#4a171b] hover:bg-[#f5e7d2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Pink-to-Orange Welcome Card */}
            <div className="px-4">
              <div className="rounded-2xl bg-gradient-to-r from-[#641923] to-[#96611c] p-5 text-white shadow-md">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f5e7d2] text-[#641923]">
                    <User className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-[var(--font-poppins)] text-[17px] font-semibold leading-tight">
                      {user ? "Welcome back" : "Welcome to Pratha"}
                    </p>
                    <p className="mt-0.5 text-[12px] text-white/90 truncate">
                      {user
                        ? user.email
                        : "Login to see your bookings and family gotra"}
                    </p>
                  </div>
                </div>
                <Link
                  href="/profile"
                  onClick={() => setDrawerOpen(false)}
                  className="mt-4 block w-full rounded-full bg-white py-2.5 text-center font-[var(--font-poppins)] text-[14px] font-semibold text-[#641923] shadow-xs"
                >
                  {user ? "My Account" : "Login"}
                </Link>
              </div>
            </div>

            {/* 2-Column Utility Row */}
            <div className="mt-4 grid grid-cols-2 gap-3 px-4">
              <button
                type="button"
                onClick={() => {
                  const idx = LANGUAGE_OPTIONS.findIndex((o) => o.code === language);
                  const next = LANGUAGE_OPTIONS[(idx + 1) % LANGUAGE_OPTIONS.length];
                  setLanguage(next.code);
                }}
                className="flex items-center justify-between rounded-xl border border-[#e7c7a1] bg-white px-3 py-2.5 text-[13px] font-medium text-[#4a171b]"
              >
                <span>Language</span>
                <span className="rounded-full bg-[#fff4df] px-2 py-0.5 text-[11px] font-semibold text-[#641923]">
                  {currentLang.short}
                </span>
              </button>
              <Link
                href="/gyan"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-[#e7c7a1] bg-white px-3 py-2.5 text-[13px] font-medium text-[#4a171b]"
              >
                <HelpCircle className="h-4 w-4 text-[#795b54]" />
                <span>Help</span>
              </Link>
            </div>

            {/* Explore Tiles */}
            <div className="mt-6 px-4">
              <p className="font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-widest text-[#795b54]">
                Explore
              </p>
              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {DRAWER_TILES.map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <Link
                      key={tile.label}
                      href={tile.href}
                      onClick={() => setDrawerOpen(false)}
                      className="drawer-tile-pattern flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#e7c7a1] p-2.5 text-center transition-transform active:scale-95"
                    >
                      <Icon className="h-5 w-5 text-[#641923]" />
                      <span className="font-[var(--font-poppins)] text-[10px] font-semibold leading-tight text-[#4a171b]">
                        {tile.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Seva & Donations -> pratha.life */}
            <div className="mt-5 px-4">
              <a
                href="https://pratha.life"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-between rounded-2xl border border-[#e8b84f]/40 bg-gradient-to-r from-[#4a1017] to-[#26070d] px-4 py-3 text-[#f7d782] shadow-sm"
              >
                <div>
                  <p className="font-[var(--font-poppins)] text-[13px] font-semibold">
                    Seva &amp; Donations
                  </p>
                  <p className="text-[11px] text-[#e5cbba]">
                    Support a sacred cause on pratha.life
                  </p>
                </div>
                <Gift className="h-5 w-5 text-[#f4c85b] shrink-0" />
              </a>
            </div>

            {/* Bottom Brand Banner */}
            <div className="mt-auto p-4">
              <div className="flex items-center gap-3 rounded-2xl border border-[#e7c7a1] bg-[#fff4df] p-3.5">
                <img
                  src="/logo.png"
                  alt="Pratha"
                  className="h-10 w-10 rounded-xl bg-[#26070d] p-1 object-contain"
                />
                <div>
                  <p className="font-[var(--font-poppins)] text-[13px] font-semibold text-[#4a171b]">
                    Pratha Sacred Sanctuary
                  </p>
                  <p className="text-[11px] text-[#795b54]">
                    Authentic Vedic Pujas &amp; Panchang
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
