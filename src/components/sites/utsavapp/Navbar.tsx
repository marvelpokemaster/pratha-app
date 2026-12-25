"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_LINKS } from "./data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-[#f0e2d3] shadow-xs">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff6a00] to-[#e03e00] text-white font-bold text-lg shadow-sm">
            ॐ
          </div>
          <span className="font-[var(--font-inria)] text-2xl font-bold tracking-tight text-[#2b1810]">
            Utsav
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-[#3b2920] hover:bg-[#fff3e6] hover:text-[#d9480f] transition-colors"
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {dropdownOpen && (
                  <div className="absolute left-0 top-full pt-1 w-48">
                    <div className="rounded-xl bg-white p-1.5 shadow-lg border border-[#f0e2d3]">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-lg px-3 py-2 text-sm text-[#3b2920] hover:bg-[#fff3e6] hover:text-[#d9480f] transition-colors"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#3b2920] hover:bg-[#fff3e6] hover:text-[#d9480f] transition-colors"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://utsavapp.in/puja"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gradient-to-r from-[#ff6a00] to-[#e03e00] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity"
          >
            Book Puja
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden rounded-lg p-2 text-[#3b2920] hover:bg-[#fff3e6]"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#f0e2d3] bg-white px-4 pb-5 pt-3 shadow-md">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) =>
              item.children ? (
                <div key={item.label} className="py-1">
                  <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#9c6b4e]">
                    {item.label}
                  </div>
                  <div className="ml-2 flex flex-col gap-0.5 border-l-2 border-[#f4dcc4] pl-3">
                    {item.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg px-2 py-2 text-sm font-medium text-[#3b2920] hover:bg-[#fff3e6] hover:text-[#d9480f]"
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#3b2920] hover:bg-[#fff3e6] hover:text-[#d9480f]"
                >
                  {item.label}
                </a>
              )
            )}
            <a
              href="https://utsavapp.in/puja"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded-full bg-gradient-to-r from-[#ff6a00] to-[#e03e00] px-5 py-2.5 text-center text-sm font-semibold text-white shadow-sm"
            >
              Book Puja
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
