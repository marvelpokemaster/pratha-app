import { BookOpen, CalendarCheck, Flame, ShieldCheck, Sparkles, Truck } from "lucide-react";

const PILLARS = [
  { label: "Vedic Sankalpa", icon: Sparkles },
  { label: "Official Booking Ref", icon: ShieldCheck },
  { label: "Prasad Delivery", icon: Truck },
  { label: "Daily Panchang", icon: CalendarCheck },
  { label: "Dharmik Gyan", icon: BookOpen },
  { label: "Live Darshan", icon: Flame },
];

export function TrustStatsSection() {
  const repeated = [...PILLARS, ...PILLARS, ...PILLARS, ...PILLARS];

  return (
    <section className="overflow-hidden bg-gradient-to-r from-[#AF52DE] to-[#007AFF] pt-10 pb-8 text-white">
      <div className="page-x mb-6">
        <h2 className="font-[var(--font-poppins)] text-[18px] leading-[26px] font-semibold md:text-center">
          Pratha is <span className="text-[#e8b84f]">built for</span> authentic devotion
        </h2>
      </div>

      <div className="overflow-hidden">
        <div className="animate-marquee-x flex items-center gap-5 px-4">
          {repeated.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.label}-${idx}`}
                className="flex h-14 md:h-16 min-w-48 shrink-0 items-center justify-center gap-2.5 rounded-[16px] bg-[#26070d]/60 border-y border-[#e8b84f]/15 px-5 text-[#4a171b] drop-shadow-[0px_0px_8px_rgba(255,255,255,0.8)]"
              >
                <Icon className="h-5 w-5 text-[#641923] shrink-0" />
                <span className="font-[var(--font-poppins)] text-[14px] font-semibold whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
