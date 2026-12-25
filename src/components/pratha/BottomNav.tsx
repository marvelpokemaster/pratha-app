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
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white shadow-bottom-bar pb-[env(safe-area-inset-bottom)]"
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
                active ? "text-[#ea5c26]" : "text-[#515969] hover:text-[#1a2b3c]"
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? "text-[#ea5c26]" : ""}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
