"use client";

import { BookOpen, Calendar, Flame, Gift, Home } from "lucide-react";

const BOTTOM_ITEMS = [
  { label: "Home", href: "#top", icon: Home, active: true },
  { label: "Puja", href: "#pujas", icon: Flame, active: false },
  { label: "Bhet", href: "https://utsavapp.in/bhet", icon: Gift, external: true, active: false },
  { label: "Panchang", href: "#panchang", icon: Calendar, active: false },
  { label: "Gyan", href: "#gyan", icon: BookOpen, active: false },
];

export function BottomNav() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-[#f0e2d3] bg-white/95 backdrop-blur shadow-[0_-4px_16px_rgba(43,24,16,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16">
        {BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          const classes = `flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
            item.active
              ? "text-[#d9480f]"
              : "text-[#6b5344] hover:text-[#d9480f]"
          }`;
          if (item.external) {
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={classes}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </a>
            );
          }
          return (
            <a key={item.label} href={item.href} className={classes}>
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
