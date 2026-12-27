"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Flame, Gift, ShoppingBag, Sparkles } from "lucide-react";

const ITEMS = [
  { label: "Bhet", href: "/bhet", icon: Gift },
  { label: "Puja", href: "/puja", icon: Flame },
  { label: "Pratha", href: "/", icon: Sparkles },
  { label: "Store", href: "/store", icon: ShoppingBag },
  { label: "Gyan", href: "/gyan", icon: BookOpen },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Explore"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#26070d]/95 backdrop-blur-xl border-t border-[#e8b84f]/25 shadow-bottom-bar pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 font-[var(--font-poppins)] text-[11px] font-medium transition-colors ${
                active ? "text-[#f4c85b]" : "text-[#d9bfa9] hover:text-[#fff4df]"
              }`}
            >
              <span
                className={`flex items-center justify-center rounded-full px-3 py-0.5 transition-colors ${
                  active ? "bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] text-[#26070d]" : ""
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
