"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Flame, MapPin, Search } from "lucide-react";
import { getPujas, type Puja } from "@/lib/api";
import { PujaBookingModal } from "@/components/pratha/PujaBookingModal";

const CATEGORIES = [
  { key: "all", label: "All Offerings" },
  { key: "special", label: "Special" },
  { key: "archana", label: "Archana" },
  { key: "abhishekam", label: "Abhishekam" },
  { key: "gau_seva", label: "Gau Seva" },
];

export default function PujaPage() {
  const [pujas, setPujas] = useState<Puja[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Puja | null>(null);

  useEffect(() => {
    getPujas()
      .then((rows) => {
        setPujas(rows);
        setError("");
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load pujas."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return pujas.filter((p) => {
      const catOk =
        category === "all" || (p.offeringKind || "").toLowerCase() === category;
      const q = search.trim().toLowerCase();
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.templeName.toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [pujas, category, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-r from-[#26070d] via-[#4a1017] to-[#641923] p-8 text-white shadow-lg">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#e8b84f]">
          Sacred Temple Offerings
        </span>
        <h1 className="mt-1 font-[var(--font-inria)] text-3xl font-bold sm:text-4xl">
          Online Puja Bookings
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#f8e8cf]">
          Browse live published pujas from Supabase, submit your family sankalpa,
          and receive an official confirmation reference.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e8b84f]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search puja or temple..."
              className="w-full rounded-full border border-[#e8b84f]/40 bg-white/10 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#f8e8cf]/60 focus:border-[#e8b84f] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Category Chips */}
      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCategory(c.key)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              category === c.key
                ? "bg-[#641923] text-[#fff4df]"
                : "border border-[#e7c7a1] bg-[#fffaf1] text-[#4a171b] hover:bg-[#f8e8cf]"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-80 rounded-2xl border border-[#e7c7a1] bg-[#f5e7d2]/50 animate-pulse"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-12 text-center text-sm text-[#795b54]">
          No pujas match your filter. Try clearing search or switching categories.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((puja) => (
            <div
              key={puja.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] shadow-sm transition-all hover:border-[#b77a28] hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#4a1017] to-[#26070d]">
                {puja.imageUrl ? (
                  <img
                    src={puja.imageUrl}
                    alt={puja.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[#e8b84f]/70">
                    <Flame className="h-12 w-12" />
                  </div>
                )}
                {puja.isFeatured && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#641923] border border-[#e8b84f]/50 px-2.5 py-1 text-[11px] font-semibold text-[#fff4df]">
                    Popular
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#b77a28]">
                  {puja.offeringKind || "Sacred Puja"}
                </span>
                <h2 className="mt-1.5 font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                  {puja.title}
                </h2>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#795b54]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#b77a28]" />
                  {puja.templeName}
                </p>
                {puja.description && (
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#795b54]">
                    {puja.description}
                  </p>
                )}
                <div className="mt-auto pt-4 border-t border-[#e7c7a1]/60 flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-[#641923]">
                      {puja.priceRupees === 0
                        ? "Free"
                        : `₹${puja.priceRupees.toLocaleString("en-IN")}`}
                    </span>
                    {puja.durationStr && (
                      <p className="text-[11px] text-[#947871]">{puja.durationStr}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(puja)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#641923] px-4 py-2 text-xs font-semibold text-[#fff4df] hover:bg-[#b77a28] hover:text-[#26070d] transition-colors"
                  >
                    Book Now <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <PujaBookingModal puja={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
