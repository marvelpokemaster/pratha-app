"use client";

import { useEffect, useMemo, useState } from "react";
import { Calendar, Clock, Sparkles, Sun, Sunset } from "lucide-react";
import { computePanchang, PANCHANG_CITIES } from "@/lib/panchang";
import { getEvents, getFestivals, type EventItem, type Festival } from "@/lib/api";

export default function PanchangPage() {
  const [tab, setTab] = useState<"daily" | "monthly" | "festivals">(() => {
    if (typeof window === "undefined") return "daily";
    const t = new URLSearchParams(window.location.search).get("tab");
    return t === "daily" || t === "monthly" || t === "festivals" ? t : "daily";
  });
  const [city, setCity] = useState(() => {
    if (typeof window === "undefined") return "Mumbai";
    const c = new URLSearchParams(window.location.search).get("city");
    return c && PANCHANG_CITIES.includes(c) ? c : "Mumbai";
  });
  const [selectedDate, setSelectedDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([getFestivals(), getEvents()]).then(([fRes, eRes]) => {
      if (fRes.status === "fulfilled") setFestivals(fRes.value);
      if (eRes.status === "fulfilled") setEvents(eRes.value);
      setLoading(false);
    });
  }, []);

  const info = useMemo(() => {
    const d = new Date(`${selectedDate}T12:00:00`);
    return computePanchang(isNaN(d.getTime()) ? new Date() : d, city);
  }, [selectedDate, city]);

  const monthDays = useMemo(() => {
    const base = new Date(`${selectedDate}T12:00:00`);
    const y = base.getFullYear();
    const m = base.getMonth();
    const total = new Date(y, m + 1, 0).getDate();
    return Array.from({ length: total }, (_, idx) => {
      const d = new Date(y, m, idx + 1, 12, 0, 0);
      return { day: idx + 1, date: d, info: computePanchang(d, city) };
    });
  }, [selectedDate, city]);

  return (
    <div className="min-h-screen bg-transparent pb-12">
      <div className="bg-gradient-to-br from-[#4f0d18]/90 via-[#380912]/80 to-transparent border-b border-[#e8b84f]/15 pt-6 pb-4">
        <div className="page-x">
          <span className="inline-flex items-center gap-1.5 font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#f4c85b]">
            <Calendar className="h-3.5 w-3.5" /> Vedic Almanac
          </span>
          <h1 className="mt-1 font-[var(--font-poppins)] text-[22px] sm:text-[28px] font-bold text-[#fff8ed]">
            Panchang &amp; <span className="text-[#f4c85b]">Festivals</span>
          </h1>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-10 rounded-full border border-[#e7c7a1] bg-white px-4 font-[var(--font-poppins)] text-[13px] font-medium text-[#4a171b] shadow-2xs focus:border-[#b77a28] focus:outline-none"
            >
              {PANCHANG_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="h-10 rounded-full border border-[#e7c7a1] bg-white px-4 font-[var(--font-poppins)] text-[13px] font-medium text-[#4a171b] shadow-2xs focus:border-[#b77a28] focus:outline-none"
            />
          </div>

          <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {(
              [
                ["daily", "Daily Panchang"],
                ["monthly", "Monthly Calendar"],
                ["festivals", "Festivals & Events"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={`shrink-0 rounded-full px-4 py-1.5 font-[var(--font-poppins)] text-[12px] font-semibold transition-all ${
                  tab === k
                    ? "bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] text-[#26070d] shadow-xs"
                    : "border border-[#e7c7a1] bg-white text-[#4a171b] hover:border-[#b77a28]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="page-x pt-4">
        {tab === "daily" && (
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-2xl border border-[#e7c7a1] bg-white p-5 sm:p-6 shadow-card-raised">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e7c7a1] pb-4">
                <div>
                  <p className="font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#f4c85b]">
                    {info.city} · {info.paksha}
                  </p>
                  <h2 className="font-[var(--font-poppins)] text-xl sm:text-2xl font-semibold text-[#4a171b]">
                    {info.dateLabel}
                  </h2>
                </div>
                <span className="rounded-full bg-[#fff4df] px-3 py-1 font-[var(--font-poppins)] text-xs font-semibold text-[#641923]">
                  {info.vaar}
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  ["Tithi", info.tithi],
                  ["Nakshatra", info.nakshatra],
                  ["Yoga", info.yoga],
                  ["Karana", info.karana],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] p-4"
                  >
                    <p className="font-[var(--font-poppins)] text-[10px] font-semibold uppercase tracking-wider text-[#795b54]">
                      {label}
                    </p>
                    <p className="mt-1 font-[var(--font-poppins)] text-lg font-semibold text-[#4a171b]">
                      {val}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-[#e7c7a1] bg-white p-5 shadow-card-raised">
                <div className="flex items-center gap-3">
                  <Sun className="h-5 w-5 text-[#b77a28]" />
                  <div>
                    <p className="text-xs text-[#795b54]">Sunrise</p>
                    <p className="font-[var(--font-poppins)] font-semibold text-[#4a171b]">
                      {info.sunrise}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <Sunset className="h-5 w-5 text-[#641923]" />
                  <div>
                    <p className="text-xs text-[#795b54]">Sunset</p>
                    <p className="font-[var(--font-poppins)] font-semibold text-[#4a171b]">
                      {info.sunset}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                <p className="inline-flex items-center gap-1.5 font-[var(--font-poppins)] text-xs font-semibold text-emerald-800">
                  <Sparkles className="h-3.5 w-3.5" /> Abhijit Muhurat (Auspicious)
                </p>
                <p className="mt-1 font-[var(--font-poppins)] text-base font-bold text-emerald-900">
                  {info.abhijitMuhurat}
                </p>
              </div>

              <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff4df] p-5">
                <p className="inline-flex items-center gap-1.5 font-[var(--font-poppins)] text-xs font-semibold text-[#641923]">
                  <Clock className="h-3.5 w-3.5" /> Rahu Kaal (Avoid New Work)
                </p>
                <p className="mt-1 font-[var(--font-poppins)] text-base font-bold text-[#4a171b]">
                  {info.rahuKaal}
                </p>
              </div>
            </div>
          </div>
        )}

        {tab === "monthly" && (
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {monthDays.map(({ day, info: dInfo }) => (
              <div
                key={day}
                className="rounded-2xl border border-[#e7c7a1] bg-white p-4 shadow-card-raised"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[var(--font-poppins)] text-xl font-bold text-[#641923]">
                    {day}
                  </span>
                  <span className="text-[10px] font-semibold text-[#795b54]">
                    {dInfo.paksha.split(" ")[0]}
                  </span>
                </div>
                <p className="mt-2 font-[var(--font-poppins)] text-xs font-semibold text-[#4a171b]">
                  {dInfo.tithi}
                </p>
                <p className="text-[11px] text-[#795b54]">{dInfo.nakshatra}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "festivals" && (
          <div className="space-y-8">
            <div>
              <h2 className="font-[var(--font-poppins)] text-xl font-bold text-[#fff8ed]">
                Sacred Festivals
              </h2>
              {loading ? (
                <div className="mt-4 h-40 rounded-2xl bg-[#e7c7a1] animate-pulse" />
              ) : festivals.length === 0 ? (
                <p className="mt-3 text-sm text-[#795b54]">No festivals published yet.</p>
              ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {festivals.map((f) => (
                    <div
                      key={f.id}
                      className="rounded-2xl border border-[#e7c7a1] bg-white p-5 shadow-card-raised"
                    >
                      {f.monthHint && (
                        <span className="rounded-full bg-[#fff4df] px-2.5 py-0.5 font-[var(--font-poppins)] text-[11px] font-semibold text-[#641923]">
                          {f.monthHint}
                        </span>
                      )}
                      <h3 className="mt-3 font-[var(--font-poppins)] text-base font-semibold text-[#4a171b]">
                        {f.name}
                      </h3>
                      {f.summary && (
                        <p className="mt-1.5 font-[var(--font-quicksand)] text-xs leading-relaxed text-[#795b54]">
                          {f.summary}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {events.length > 0 && (
              <div>
                <h2 className="font-[var(--font-poppins)] text-xl font-bold text-[#fff8ed]">
                  Upcoming Temple Events
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {events.map((ev) => (
                    <div
                      key={ev.id}
                      className="rounded-2xl border border-[#e7c7a1] bg-white p-5 shadow-card-raised"
                    >
                      <h3 className="font-[var(--font-poppins)] text-base font-semibold text-[#4a171b]">
                        {ev.title}
                      </h3>
                      {ev.templeName && (
                        <p className="mt-1 text-xs font-semibold text-[#641923]">
                          {ev.templeName}
                        </p>
                      )}
                      {ev.startsAt && (
                        <p className="mt-1 text-xs text-[#795b54]">
                          {new Date(ev.startsAt).toLocaleDateString("en-IN", {
                            dateStyle: "medium",
                          })}
                        </p>
                      )}
                      {ev.description && (
                        <p className="mt-2 line-clamp-3 font-[var(--font-quicksand)] text-xs text-[#795b54]">
                          {ev.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
