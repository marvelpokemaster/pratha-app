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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-r from-[#26070d] via-[#4a1017] to-[#641923] p-8 text-white shadow-lg">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#e8b84f]">
          <Calendar className="h-3.5 w-3.5" /> Vedic Almanac
        </span>
        <h1 className="mt-1 font-[var(--font-inria)] text-3xl font-bold sm:text-4xl">
          Panchang &amp; Festivals
        </h1>
        <p className="mt-2 text-sm text-[#f8e8cf]">
          Daily tithi, nakshatra, Rahu Kaal, Abhijit Muhurat, and live Supabase
          festivals &amp; temple events.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-full border border-[#e8b84f]/50 bg-[#26070d] px-4 py-2 text-sm text-[#fff4df]"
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
            className="rounded-full border border-[#e8b84f]/50 bg-[#26070d] px-4 py-2 text-sm text-[#fff4df]"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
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
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
              tab === k
                ? "bg-[#641923] text-[#fff4df]"
                : "border border-[#e7c7a1] bg-[#fffaf1] text-[#4a171b] hover:bg-[#f8e8cf]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "daily" && (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-3xl border border-[#e7c7a1] bg-[#fffaf1] p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e7c7a1] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#b77a28]">
                  {info.city} · {info.paksha}
                </p>
                <h2 className="font-[var(--font-inria)] text-2xl font-bold text-[#4a171b]">
                  {info.dateLabel}
                </h2>
              </div>
              <span className="rounded-full bg-[#f8e8cf] px-3 py-1 text-xs font-semibold text-[#641923]">
                {info.vaar}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#947871]">
                    {label}
                  </p>
                  <p className="mt-1 font-[var(--font-inria)] text-xl font-bold text-[#4a171b]">
                    {val}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <Sun className="h-5 w-5 text-[#b77a28]" />
                <div>
                  <p className="text-xs text-[#947871]">Sunrise</p>
                  <p className="font-bold text-[#4a171b]">{info.sunrise}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Sunset className="h-5 w-5 text-[#641923]" />
                <div>
                  <p className="text-xs text-[#947871]">Sunset</p>
                  <p className="font-bold text-[#4a171b]">{info.sunset}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e7c7a1] bg-[#EBF3EE] p-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D5A43]">
                <Sparkles className="h-3.5 w-3.5" /> Abhijit Muhurat (Auspicious)
              </p>
              <p className="mt-1 text-base font-bold text-[#2D5A43]">
                {info.abhijitMuhurat}
              </p>
            </div>

            <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff4df] p-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#641923]">
                <Clock className="h-3.5 w-3.5" /> Rahu Kaal (Avoid New Work)
              </p>
              <p className="mt-1 text-base font-bold text-[#641923]">
                {info.rahuKaal}
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === "monthly" && (
        <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {monthDays.map(({ day, info: dInfo }) => (
            <div
              key={day}
              className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-4 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-[var(--font-inria)] text-xl font-bold text-[#641923]">
                  {day}
                </span>
                <span className="text-[10px] font-semibold text-[#b77a28]">
                  {dInfo.paksha.split(" ")[0]}
                </span>
              </div>
              <p className="mt-2 text-xs font-bold text-[#4a171b]">{dInfo.tithi}</p>
              <p className="text-[11px] text-[#795b54]">{dInfo.nakshatra}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "festivals" && (
        <div className="mt-8 space-y-10">
          <div>
            <h2 className="font-[var(--font-inria)] text-2xl font-bold text-[#4a171b]">
              Sacred Festivals
            </h2>
            {loading ? (
              <div className="mt-4 h-40 rounded-2xl bg-[#f5e7d2]/50 animate-pulse" />
            ) : festivals.length === 0 ? (
              <p className="mt-3 text-sm text-[#795b54]">No festivals published yet.</p>
            ) : (
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {festivals.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-5 shadow-sm"
                  >
                    {f.monthHint && (
                      <span className="rounded-full bg-[#f8e8cf] px-2.5 py-0.5 text-[11px] font-semibold text-[#641923]">
                        {f.monthHint}
                      </span>
                    )}
                    <h3 className="mt-3 font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                      {f.name}
                    </h3>
                    {f.summary && (
                      <p className="mt-2 text-xs leading-relaxed text-[#795b54]">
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
              <h2 className="font-[var(--font-inria)] text-2xl font-bold text-[#4a171b]">
                Upcoming Temple Events
              </h2>
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {events.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-5 shadow-sm"
                  >
                    <h3 className="font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                      {ev.title}
                    </h3>
                    {ev.templeName && (
                      <p className="mt-1 text-xs font-medium text-[#b77a28]">
                        {ev.templeName}
                      </p>
                    )}
                    {ev.startsAt && (
                      <p className="mt-1 text-xs text-[#947871]">
                        {new Date(ev.startsAt).toLocaleDateString("en-IN", {
                          dateStyle: "medium",
                        })}
                      </p>
                    )}
                    {ev.description && (
                      <p className="mt-2 line-clamp-3 text-xs text-[#795b54]">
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
  );
}
