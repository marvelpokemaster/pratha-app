"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, User, X } from "lucide-react";
import { useAuth } from "./AuthContext";

const DESKTOP_LINKS = [
  { label: "Puja", href: "/puja" },
  { label: "Bhet", href: "/bhet" },
  { label: "Siddha Store", href: "/store" },
  { label: "Rashifal", href: "/rashifal" },
  { label: "Gyan", href: "/gyan" },
];

export function AppHeader() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [panchangOpen, setPanchangOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e7c7a1] bg-[#fffaf1]/95 backdrop-blur shadow-xs">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/logo.png"
            alt="Pratha"
            className="h-9 w-9 rounded-xl object-contain bg-[#26070d] p-1 shadow-xs"
          />
          <span className="font-[var(--font-inria)] text-2xl font-bold tracking-tight text-[#4a171b]">
            Pratha
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {DESKTOP_LINKS.slice(0, 3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-[#f8e8cf] text-[#641923]"
                  : "text-[#4a171b] hover:bg-[#f8e8cf]/70 hover:text-[#641923]"
              }`}
            >
              {item.label}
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
              onClick={() => setPanchangOpen((v) => !v)}
              className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/panchang")
                  ? "bg-[#f8e8cf] text-[#641923]"
                  : "text-[#4a171b] hover:bg-[#f8e8cf]/70 hover:text-[#641923]"
              }`}
            >
              Panchang
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  panchangOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {panchangOpen && (
              <div className="absolute left-0 top-full w-48 pt-1">
                <div className="rounded-xl border border-[#e7c7a1] bg-[#fffaf1] p-1.5 shadow-lg">
                  <Link
                    href="/panchang?tab=daily"
                    className="block rounded-lg px-3 py-2 text-sm text-[#4a171b] hover:bg-[#f8e8cf]"
                  >
                    Daily Panchang
                  </Link>
                  <Link
                    href="/panchang?tab=monthly"
                    className="block rounded-lg px-3 py-2 text-sm text-[#4a171b] hover:bg-[#f8e8cf]"
                  >
                    Monthly Calendar
                  </Link>
                  <Link
                    href="/panchang?tab=festivals"
                    className="block rounded-lg px-3 py-2 text-sm text-[#4a171b] hover:bg-[#f8e8cf]"
                  >
                    Festivals &amp; Events
                  </Link>
                </div>
              </div>
            )}
          </div>

          {DESKTOP_LINKS.slice(3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-[#f8e8cf] text-[#641923]"
                  : "text-[#4a171b] hover:bg-[#f8e8cf]/70 hover:text-[#641923]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 rounded-full border border-[#e7c7a1] bg-[#fff8ed] px-4 py-1.5 text-sm font-medium text-[#4a171b] hover:border-[#b77a28] transition-colors"
          >
            <User className="h-4 w-4 text-[#b77a28]" />
            {user ? "My Account" : "Sign In"}
          </Link>
          <Link
            href="/puja"
            className="rounded-full bg-gradient-to-r from-[#641923] to-[#4a1017] px-5 py-2 text-sm font-semibold text-[#fff4df] shadow-sm hover:brightness-110 transition-all"
          >
            Book Puja
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/profile"
            aria-label="Account"
            className="rounded-full border border-[#e7c7a1] bg-[#fff8ed] p-2 text-[#4a171b]"
          >
            <User className="h-4 w-4 text-[#641923]" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="rounded-lg p-2 text-[#4a171b] hover:bg-[#f8e8cf]"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#e7c7a1] bg-[#fffaf1] px-4 pb-5 pt-3 shadow-md">
          <div className="flex flex-col gap-1">
            {[
              { label: "Home", href: "/" },
              { label: "Puja Bookings", href: "/puja" },
              { label: "Bhet & Chadhawa", href: "/bhet" },
              { label: "Siddha Store", href: "/store" },
              { label: "Daily Panchang", href: "/panchang?tab=daily" },
              { label: "Festivals & Events", href: "/panchang?tab=festivals" },
              { label: "Rashifal", href: "/rashifal" },
              { label: "Dharmik Gyan & Temples", href: "/gyan" },
              { label: user ? "My Profile & Bookings" : "Sign In / Register", href: "/profile" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#4a171b] hover:bg-[#f8e8cf]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
