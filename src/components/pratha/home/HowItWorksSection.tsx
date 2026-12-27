"use client";

import { useState } from "react";
import { FileText, HeartHandshake, PackageCheck, Play, Sparkles } from "lucide-react";

const STEPS = [
  {
    id: 0,
    title: "Register with details",
    description:
      "Select a sacred puja and enter family members' name, gotra, and nakshatra for your personalized sankalpa.",
    icon: FileText,
  },
  {
    id: 1,
    title: "Get photo / video of your Puja",
    description:
      "Receive your official booking confirmation reference and ritual updates right inside your Pratha account.",
    icon: Sparkles,
  },
  {
    id: 2,
    title: "Receive prasad at home",
    description:
      "Blessed prasad is packed thoughtfully and dispatched directly from the partnered temple to your doorstep.",
    icon: PackageCheck,
  },
  {
    id: 3,
    title: "Share blessings with family",
    description:
      "Share prasad, mantras, and temple darshan moments with your loved ones anytime.",
    icon: HeartHandshake,
  },
];

export function HowItWorksSection() {
  const [active, setActive] = useState(0);
  const current = STEPS[active];
  const ActiveIcon = current.icon;

  return (
    <section className="bg-gradient-to-r from-[#4a1017] to-[#26070d] py-14 md:py-20 text-white">
      <div className="page-x">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Column: Heading + Interactive Vertical Steps */}
          <div className="max-w-md">
            <h2 className="font-[var(--font-poppins)] text-[22px] md:text-[32px] leading-tight font-semibold">
              How to <span className="text-[#e8b84f]">Book Puja</span> with Pratha?
            </h2>

            {/* Desktop Vertical Steps */}
            <div className="mt-8 hidden lg:flex flex-col gap-5">
              {STEPS.map((step, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    className="group flex items-stretch gap-4 text-left"
                  >
                    {/* Vertical 6px track */}
                    <div className="relative w-1.5 shrink-0 overflow-hidden rounded-full bg-[#e7c7a1]/40">
                      <div
                        className={`w-full rounded-full transition-all duration-300 ${
                          isActive
                            ? "h-full bg-gradient-to-b from-[#e8b84f] to-[#4a1017]"
                            : "h-0 bg-transparent"
                        }`}
                      />
                    </div>
                    <div className="py-1">
                      <p
                        className={`font-[var(--font-poppins)] text-[17px] font-semibold transition-opacity ${
                          isActive ? "text-white" : "text-white/75 group-hover:text-white"
                        }`}
                      >
                        {step.title}
                      </p>
                      {isActive && (
                        <p className="mt-1 font-[var(--font-quicksand)] text-[14px] leading-relaxed text-white/90">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Glowing 16:9 Step Preview Card */}
          <div>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#4a171b] drop-shadow-[0px_0px_8px_rgba(255,255,255,0.8)] flex flex-col items-center justify-center p-6 md:p-10 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#26070d] via-[#4a171b] to-[#26070d]"
              />
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] text-[#26070d] shadow-lg">
                  <ActiveIcon className="h-8 w-8" />
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-[var(--font-poppins)] text-[11px] font-semibold text-[#e8b84f]">
                  <Play className="h-3 w-3 fill-current" />
                  Step {active + 1} of 4
                </span>
                <h3 className="mt-3 font-[var(--font-poppins)] text-[20px] md:text-[24px] font-semibold text-white">
                  {current.title}
                </h3>
                <p className="mt-2 max-w-md font-[var(--font-quicksand)] text-[14px] md:text-[15px] leading-relaxed text-white/85">
                  {current.description}
                </p>
              </div>
            </div>

            {/* Mobile Horizontal Scrollable Step Selector */}
            <div className="mt-6 flex lg:hidden gap-4 overflow-x-auto no-scrollbar pb-1">
              {STEPS.map((step, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    className="min-w-[165px] shrink-0 text-left"
                  >
                    <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-white/30">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-full bg-gradient-to-r from-[#e8b84f] to-[#4a1017]"
                            : "w-0"
                        }`}
                      />
                    </div>
                    <p
                      className={`font-[var(--font-poppins)] text-[13px] font-semibold leading-snug ${
                        isActive ? "text-white" : "text-white/70"
                      }`}
                    >
                      {step.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
