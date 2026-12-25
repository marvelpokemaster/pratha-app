"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Calendar, Flame, Gift, Home } from "lucide-react";

const ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Puja", href: "/puja", icon: Flame },
  { label: "Bhet", href: "/bhet", icon: Gift },
  { label: "Panchang", href: "/panchang", icon: Calendar },
  { label: "Gyan", href: "/gyan", icon: BookOpen },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-[#e7c7a1] bg-[#fffaf1]/95 backdrop-blur shadow-[0_-4px_16px_rgba(38,7,13,0.1)] pb-[env(safe-area-inset-bottom)]"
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
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                active ? "text-[#641923]" : "text-[#795b54] hover:text-[#641923]"
              }`}
            >
              <div
                className={`rounded-full px-3 py-1 transition-colors ${
                  active ? "bg-[#f8e8cf]" : ""
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "text-[#641923]" : ""}`} />
              </div>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
