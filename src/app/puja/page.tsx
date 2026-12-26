"use client";

import { useEffect, useMemo, useState } from "react";
import { Calendar, MapPin, Search } from "lucide-react";
import { getPujas, type Puja } from "@/lib/api";
import { PujaBookingModal } from "@/components/pratha/PujaBookingModal";
import { pickFallbackImage } from "@/lib/images";
import { SafeImage } from "@/components/pratha/SafeImage";

const CATEGORIES = [
  { key: "all", label: "All Pujas" },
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
    <div className="min-h-screen bg-[#fffaf2] pb-12">
      {/* Utsav Soft Pink-to-Cream Header */}
      <div className="bg-gradient-to-b from-[#fce4ec] via-[#fdf4e7] to-[#fffaf2] pt-6 pb-4">
        <div className="page-x">
          <h1 className="font-[var(--font-poppins)] text-[22px] sm:text-[28px] font-semibold text-[#1a2b3c]">
            Upcoming <span className="text-[#c2410c]">Special Pujas</span>
          </h1>
          <p className="mt-1 font-[var(--font-quicksand)] text-[14px] sm:text-[15px] font-medium text-[#515969]">
            Book authentic Vedic pujas at partnered temples and receive holy prasad at home.
          </p>

          {/* Pill Search */}
          <div className="relative mt-4 max-w-xl">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search puja or temple..."
              className="w-full h-11 rounded-full border border-[#e2e2e2] bg-white pl-4 pr-11 font-[var(--font-quicksand)] text-[14px] font-medium text-[#1a2b3c] placeholder:text-[#515969]/75 shadow-[0_1px_4px_rgba(26,43,60,0.04)] focus:border-[#ff9800] focus:outline-none"
            />
            <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#515969]" />
          </div>

          {/* Category Chips */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCategory(c.key)}
                className={`shrink-0 rounded-full px-4 py-1.5 font-[var(--font-poppins)] text-[12px] font-semibold transition-all ${
                  category === c.key
                    ? "bg-gradient-to-r from-[#ff9800] to-[#ea5c26] text-white shadow-xs"
                    : "border border-[#e2e2e2] bg-white text-[#1a2b3c] hover:border-[#ff9800]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="page-x pt-4">
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-96 rounded-[16px] bg-[#f2eee8] animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#f2eee8] bg-white p-12 text-center text-sm text-[#515969]">
            No pujas match your filter. Try clearing search or switching categories.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((puja, idx) => (
              <article
                key={puja.id}
                className="group overflow-clip rounded-[16px] drop-shadow-md hover:drop-shadow-xl transition-all duration-200 flex flex-col"
                style={{ backgroundColor: "#070904" }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a1310]">
                  <SafeImage
                    src={puja.imageUrl}
                    fallbackSrc={pickFallbackImage(`${puja.title} ${puja.templeName}`, idx, "puja")}
                    alt={puja.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {puja.isFeatured && (
                    <span className="absolute right-3 bottom-3 rounded-full bg-black/55 px-2.5 py-0.5 font-[var(--font-poppins)] text-[10px] font-medium text-white backdrop-blur-xs">
                      Popular
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-1" style={{ backgroundColor: "#070904" }}>
                  <div className="flex flex-1 flex-col justify-between gap-2 rounded-2xl bg-white px-3.5 pt-3.5 pb-1">
                    <div>
                      <h4 className="line-clamp-1 font-[var(--font-quicksand)] text-[13px] font-semibold bg-gradient-to-r from-[#c20863] to-[#e56700] bg-clip-text text-transparent">
                        ● {puja.offeringKind ? puja.offeringKind.replaceAll("_", " ") : "Sacred Puja Offering"}
                      </h4>
                      <h2 className="mt-1 line-clamp-2 font-[var(--font-poppins)] text-[16px] leading-[22px] font-semibold text-[#1a2b3c]">
                        {puja.title}
                      </h2>
                      <div className="mt-2.5 space-y-1 font-[var(--font-quicksand)] text-[13px] font-medium text-[#515969]">
                        <p className="flex items-center gap-1.5 line-clamp-1">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#ea5c26]" />
                          <span className="truncate">{puja.templeName}</span>
                        </p>
                        {puja.durationStr && (
                          <p className="flex items-center gap-1.5 line-clamp-1">
                            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#ea5c26]" />
                            <span className="truncate">{puja.durationStr}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between border-t border-[#e2e2e2] py-2.5">
                      <span className="font-[var(--font-inria)] text-[19px] font-bold text-[#1a2b3c]">
                        {puja.priceRupees === 0
                          ? "Free Seva"
                          : `₹${puja.priceRupees.toLocaleString("en-IN")}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelected(puja)}
                        className="rounded-2xl bg-gradient-to-r from-[#ff9800] to-[#ff5757] px-6 py-2 font-[var(--font-poppins)] text-[13px] font-semibold text-white hover:brightness-105 transition-all"
                      >
                        Book Puja
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <PujaBookingModal puja={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
