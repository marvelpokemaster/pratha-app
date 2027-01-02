"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  MapPin,
  Radio,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  getArticles,
  getLiveStreams,
  getMantras,
  getTemples,
  type Article,
  type LiveStream,
  type Mantra,
  type Temple,
} from "@/lib/api";
import { RASHIFAL_LIST } from "@/lib/panchang";
import { pickFallbackImage } from "@/lib/images";
import { SafeImage } from "@/components/pratha/SafeImage";

function toYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.replace(/^www\./, "");
    let id: string | null = null;
    if (host === "youtu.be") {
      id = u.pathname.slice(1).split("/")[0] || null;
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      if (u.pathname.startsWith("/watch")) id = u.searchParams.get("v");
      else if (u.pathname.startsWith("/live/")) id = u.pathname.split("/live/")[1]?.split("/")[0] || null;
      else if (u.pathname.startsWith("/embed/")) id = u.pathname.split("/embed/")[1]?.split("/")[0] || null;
      else if (u.pathname.startsWith("/shorts/")) id = u.pathname.split("/shorts/")[1]?.split("/")[0] || null;
    }
    return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
  } catch {
    return null;
  }
}

type GyanSectionKey = "all" | "astrology" | "articles" | "mantras" | "temples" | "darshan";

const CATEGORY_TILES: {
  key: GyanSectionKey;
  label: string;
  image: string;
  overlay: string;
  href?: string;
}[] = [
  {
    key: "astrology",
    label: "Astrology",
    image: "/images/tile-astrology.jpg",
    overlay: "from-[#2d124c]/85 via-[#2d124c]/20 to-transparent",
  },
  {
    key: "mantras",
    label: "Mantra",
    image: "/images/tile-mantra.jpg",
    overlay: "from-[#7f1d1d]/85 via-[#7f1d1d]/20 to-transparent",
  },
  {
    key: "articles",
    label: "Dharmik Gyan",
    image: "/images/puja-havan-homam.jpg",
    overlay: "from-[#3b2106]/85 via-[#3b2106]/20 to-transparent",
  },
  {
    key: "temples",
    label: "Temples",
    image: "/images/hero-temple-gopuram.jpg",
    overlay: "from-[#0c4a6e]/85 via-[#0c4a6e]/15 to-transparent",
  },
  {
    key: "mantras",
    label: "Stotra",
    image: "/images/tile-stotra.jpg",
    overlay: "from-[#064e3b]/85 via-[#064e3b]/15 to-transparent",
  },
  {
    key: "darshan",
    label: "Aarti",
    image: "/images/hero-puja-aarti.jpg",
    overlay: "from-[#7c2d12]/85 via-[#7c2d12]/15 to-transparent",
  },
  {
    key: "articles",
    label: "Festivals",
    image: "/images/gyan-festival-diyas.jpg",
    overlay: "from-[#1e1b4b]/85 via-[#1e1b4b]/15 to-transparent",
    href: "/panchang?tab=festivals",
  },
  {
    key: "darshan",
    label: "Darshan",
    image: "/images/seva-prasad-thali.jpg",
    overlay: "from-[#78350f]/85 via-[#78350f]/15 to-transparent",
  },
];

export default function GyanPage() {
  const [activeKey, setActiveKey] = useState<GyanSectionKey>(() => {
    if (typeof window === "undefined") return "all";
    const t = new URLSearchParams(window.location.search).get("tab");
    return t === "articles" || t === "mantras" || t === "temples" || t === "darshan"
      ? t
      : "all";
  });
  const [articles, setArticles] = useState<Article[]>([]);
  const [mantras, setMantras] = useState<Mantra[]>([]);
  const [temples, setTemples] = useState<Temple[]>([]);
  const [streams, setStreams] = useState<LiveStream[]>([]);
  const [loading, setLoading] = useState(true);
  const [openArticle, setOpenArticle] = useState<Article | null>(null);
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    Promise.allSettled([
      getArticles(),
      getMantras(),
      getTemples(),
      getLiveStreams(),
    ]).then(([a, m, tp, s]) => {
      if (a.status === "fulfilled") setArticles(a.value);
      if (m.status === "fulfilled") setMantras(m.value);
      if (tp.status === "fulfilled") setTemples(tp.value);
      if (s.status === "fulfilled") setStreams(s.value);
      setLoading(false);
    });
  }, []);

  const q = query.trim().toLowerCase();

  const filteredArticles = useMemo(() => {
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        (a.category || "").toLowerCase().includes(q)
    );
  }, [articles, q]);

  const filteredMantras = useMemo(() => {
    if (!q) return mantras;
    return mantras.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        (m.deity || "").toLowerCase().includes(q) ||
        m.meaning.toLowerCase().includes(q)
    );
  }, [mantras, q]);

  const filteredTemples = useMemo(() => {
    if (!q) return temples;
    return temples.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        (t.deity || "").toLowerCase().includes(q) ||
        (t.address || "").toLowerCase().includes(q)
    );
  }, [temples, q]);

  async function copyMantra(m: Mantra) {
    const text = [m.name, m.devanagari, m.transliteration, m.meaning]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(m.id);
      setTimeout(() => setCopiedId((curr) => (curr === m.id ? null : curr)), 2000);
    } catch {
      // clipboard unavailable
    }
  }

  const showSection = (section: Exclude<GyanSectionKey, "all">) =>
    activeKey === "all" || activeKey === section;

  return (
    <div className="min-h-screen bg-[#fffaf2] pb-16">
      {/* Top Editorial Header + Search + 2-Row Illustrated Category Grid (Matches Utsav /gyan) */}
      <div className="page-x pt-5 pb-4">
        <p className="font-[var(--font-quicksand)] text-[14px] sm:text-[15px] leading-[22px] font-medium text-[#515969] max-w-2xl">
          Mantras, aartis, temples, and timeless wisdom from Hindu scriptures — your daily guide to dharmic living.
        </p>

        {/* Full-width Pill Search */}
        <div className="relative mt-4 max-w-2xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for Mantras, Temples, Articles"
            className="w-full h-12 rounded-full border border-[#e2e2e2] bg-white pl-5 pr-12 font-[var(--font-quicksand)] text-[14px] font-medium text-[#1a2b3c] placeholder:text-[#515969]/75 shadow-[0_1px_4px_rgba(26,43,60,0.04)] focus:border-[#ff9800] focus:outline-none"
          />
          <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#515969]" />
        </div>

        {/* 2-Row Horizontal Scrollable Illustrated Category Tiles */}
        <div className="mt-5 overflow-x-auto no-scrollbar pb-1">
          <div className="grid grid-flow-col grid-rows-2 gap-3 w-max">
            {CATEGORY_TILES.map((tile) => {
              const isSelected = activeKey === tile.key && !tile.href;
              const inner = (
                <div
                  className={`relative flex h-[96px] w-[96px] sm:h-[112px] sm:w-[116px] items-start justify-center overflow-hidden rounded-2xl bg-[#1a1310] shadow-sm transition-transform active:scale-95 ${
                    isSelected ? "ring-2 ring-[#ff9800] ring-offset-2 ring-offset-[#fffaf2]" : ""
                  }`}
                >
                  <img
                    src={tile.image}
                    alt={tile.label}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-b ${tile.overlay}`}
                  />
                  <span className="relative z-10 px-2 pt-2.5 text-center font-[var(--font-poppins)] text-[12px] sm:text-[13px] font-semibold leading-tight text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
                    {tile.label}
                  </span>
                </div>
              );

              if (tile.href) {
                return (
                  <Link key={tile.label} href={tile.href}>
                    {inner}
                  </Link>
                );
              }

              return (
                <button
                  key={tile.label}
                  type="button"
                  onClick={() =>
                    setActiveKey((prev) => (prev === tile.key ? "all" : tile.key))
                  }
                  className="text-left"
                >
                  {inner}
                </button>
              );
            })}
          </div>
        </div>

        {activeKey !== "all" && (
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setActiveKey("all")}
              className="rounded-full bg-[#fdf4e7] border border-[#e2e2e2] px-3.5 py-1 font-[var(--font-poppins)] text-[11px] font-semibold text-[#c2410c] hover:bg-[#ff9800] hover:text-white transition-colors"
            >
              Show All Sections ×
            </button>
          </div>
        )}
      </div>

      <div className="space-y-10 pt-2">
        {/* 1. Astrology / Rashifal Section (Directly below tiles like Utsav!) */}
        {showSection("astrology") && !q && (
          <section className="page-x">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="font-[var(--font-poppins)] text-[18px] sm:text-[22px] font-semibold text-[#1a2b3c]">
                  Astrology
                </h2>
                <p className="mt-0.5 font-[var(--font-quicksand)] text-[13px] sm:text-[14px] font-medium text-[#515969]">
                  Your guide to planetary movements, simple remedies, and horoscope.
                </p>
              </div>
              <Link
                href="/rashifal"
                className="shrink-0 inline-flex items-center gap-1 font-[var(--font-poppins)] text-[12px] sm:text-[13px] font-semibold text-[#c2410c] hover:underline"
              >
                See All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-4 flex gap-3.5 overflow-x-auto no-scrollbar pb-1">
              {RASHIFAL_LIST.slice(0, 6).map((r) => (
                <Link
                  key={r.id}
                  href="/rashifal"
                  className="group relative flex h-36 w-[76vw] max-w-[290px] sm:w-[270px] shrink-0 overflow-hidden rounded-2xl bg-[#2d124c] p-4 text-white shadow-card-raised"
                >
                  <img
                    src="/images/tile-astrology.jpg"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#2d124c]/95 via-[#2d124c]/75 to-[#2d124c]/30"
                  />
                  <div className="flex flex-col justify-between relative z-10 pr-12">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#ffd27a]">
                        {r.dates}
                      </span>
                      <h3 className="mt-0.5 font-[var(--font-poppins)] text-[18px] font-semibold">
                        {r.english.split(" ")[0]} ({r.sanskrit})
                      </h3>
                    </div>
                    <p className="line-clamp-2 font-[var(--font-quicksand)] text-[11px] text-white/90">
                      {r.prediction}
                    </p>
                  </div>
                  <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#ffd27a]/40 bg-white/10 font-[var(--font-poppins)] text-xs font-bold text-[#ffd27a] backdrop-blur-xs">
                    {r.english.slice(0, 2).toUpperCase()}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 2. Dharmik Gyan Articles Section */}
        {showSection("articles") && (
          <section className="page-x">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="font-[var(--font-poppins)] text-[18px] sm:text-[22px] font-semibold text-[#1a2b3c]">
                  Dharmik Gyan
                </h2>
                <p className="mt-0.5 font-[var(--font-quicksand)] text-[13px] sm:text-[14px] font-medium text-[#515969]">
                  Stories, scriptures, and timeless Hindu traditions.
                </p>
              </div>
            </div>

            {loading ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-56 rounded-2xl bg-[#f2eee8] animate-pulse" />
                ))}
              </div>
            ) : filteredArticles.length === 0 ? (
              <p className="mt-4 text-sm text-[#515969]">No articles match your search.</p>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredArticles.map((art, idx) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => setOpenArticle(art)}
                    className="text-left flex flex-col overflow-hidden rounded-[16px] bg-white shadow-card-raised hover:shadow-card-raised-hover transition-all"
                  >
                    <div className="aspect-[48/25] w-full bg-[#f2f2f2]">
                      <SafeImage
                        src={art.coverImageUrl}
                        fallbackSrc={pickFallbackImage(`${art.title} ${art.category || ""}`, idx, "article")}
                        alt={art.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="line-clamp-2 font-[var(--font-poppins)] text-[15px] leading-[21px] font-semibold text-[#1a2b3c]">
                        {art.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 font-[var(--font-quicksand)] text-xs text-[#515969]">
                        {art.excerpt}
                      </p>
                      <div className="mt-auto pt-3 flex items-center gap-2 text-[11px] text-[#515969]">
                        <span className="capitalize">{art.level || "Guide"}</span>
                        <span>•</span>
                        <span className="rounded-full border border-[#e2e2e2] bg-[#fdf4e7] px-2.5 py-0.5 font-[var(--font-poppins)] font-medium">
                          {art.category}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 3. Mantras Section */}
        {showSection("mantras") && (
          <section className="page-x">
            <div>
              <h2 className="font-[var(--font-poppins)] text-[18px] sm:text-[22px] font-semibold text-[#1a2b3c]">
                Mantras &amp; Stotra
              </h2>
              <p className="mt-0.5 font-[var(--font-quicksand)] text-[13px] sm:text-[14px] font-medium text-[#515969]">
                Sacred Devanagari chants with meanings — tap copy for daily japa.
              </p>
            </div>

            {filteredMantras.length === 0 ? (
              <p className="mt-4 text-sm text-[#515969]">No mantras published yet.</p>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {filteredMantras.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl border border-[#f2eee8] bg-white p-5 shadow-card-raised"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-[var(--font-poppins)] text-base font-semibold text-[#1a2b3c]">
                          {m.name}
                        </h3>
                        {m.deity && (
                          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#fdf4e7] px-2.5 py-0.5 font-[var(--font-poppins)] text-[11px] font-semibold text-[#c2410c]">
                            <Sparkles className="h-3 w-3" /> {m.deity}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => copyMantra(m)}
                        aria-label="Copy mantra"
                        className="inline-flex items-center gap-1 rounded-full border border-[#e2e2e2] bg-white px-3 py-1.5 font-[var(--font-poppins)] text-xs font-medium text-[#1a2b3c] hover:border-[#ff9800]"
                      >
                        {copiedId === m.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    {m.devanagari && (
                      <p className="mt-3 rounded-xl bg-[#fffaf2] border border-[#f2eee8] p-3 text-base font-medium text-[#5a0c20]">
                        {m.devanagari}
                      </p>
                    )}
                    {m.transliteration && (
                      <p className="mt-2.5 text-xs italic text-[#515969]">
                        {m.transliteration}
                      </p>
                    )}
                    <p className="mt-2 font-[var(--font-quicksand)] text-sm text-[#1a2b3c]">
                      {m.meaning}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 4. Temples Section */}
        {showSection("temples") && (
          <section className="page-x">
            <div>
              <h2 className="font-[var(--font-poppins)] text-[18px] sm:text-[22px] font-semibold text-[#1a2b3c]">
                Sacred Temples
              </h2>
              <p className="mt-0.5 font-[var(--font-quicksand)] text-[13px] sm:text-[14px] font-medium text-[#515969]">
                Explore partnered temples, deities, and locations across India.
              </p>
            </div>

            {filteredTemples.length === 0 ? (
              <p className="mt-4 text-sm text-[#515969]">No temples match your search.</p>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredTemples.map((t, idx) => (
                  <div
                    key={t.id}
                    className="overflow-hidden rounded-2xl bg-white shadow-card-raised hover:shadow-card-raised-hover transition-shadow"
                  >
                    <div className="aspect-[16/10] bg-[#f2eee8]">
                      <SafeImage
                        src={t.imageUrl}
                        fallbackSrc={pickFallbackImage(`${t.name} ${t.deity || ""}`, idx, "temple")}
                        alt={t.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-[var(--font-poppins)] text-[16px] font-semibold text-[#1a2b3c]">
                        {t.name}
                      </h3>
                      {t.deity && (
                        <p className="mt-1 font-[var(--font-poppins)] text-xs font-semibold text-[#c2410c]">
                          {t.deity}
                        </p>
                      )}
                      {t.address && (
                        <p className="mt-2 inline-flex items-start gap-1 text-xs text-[#515969]">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ea5c26]" />
                          {t.address}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 5. Live Darshan & Aarti Section */}
        {showSection("darshan") && !q && streams.length > 0 && (
          <section className="page-x">
            <div>
              <h2 className="font-[var(--font-poppins)] text-[18px] sm:text-[22px] font-semibold text-[#1a2b3c]">
                Live Darshan &amp; Aarti
              </h2>
              <p className="mt-0.5 font-[var(--font-quicksand)] text-[13px] sm:text-[14px] font-medium text-[#515969]">
                Watch official temple live broadcasts directly inside Pratha.
              </p>
            </div>

            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {streams.map((s) => {
                const embedUrl = toYouTubeEmbedUrl(s.url);
                return (
                  <div
                    key={s.id}
                    className="overflow-hidden rounded-2xl bg-white shadow-card-raised flex flex-col"
                  >
                    {embedUrl ? (
                      <div className="aspect-video w-full bg-[#1a2b3c]">
                        <iframe
                          src={embedUrl}
                          title={s.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      </div>
                    ) : (
                      <div className="aspect-video w-full bg-gradient-to-br from-[#c20863] to-[#e56700] flex flex-col items-center justify-center text-white p-6 text-center">
                        <Radio className="h-10 w-10 mb-2" />
                        <p className="text-xs opacity-90">Official Temple Broadcast Portal</p>
                      </div>
                    )}
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 font-[var(--font-poppins)] text-xs font-semibold text-[#c2410c]">
                        <Radio className="h-4 w-4 text-red-600" />
                        <span>{s.provider.toUpperCase()}</span>
                      </div>
                      <h3 className="mt-1.5 font-[var(--font-poppins)] text-[16px] font-semibold text-[#1a2b3c]">
                        {s.title}
                      </h3>
                      {s.templeName && (
                        <p className="mt-1 text-xs font-medium text-[#c2410c]">
                          {s.templeName}
                        </p>
                      )}
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 self-start inline-block rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] px-5 py-2 font-[var(--font-poppins)] text-xs font-semibold text-white"
                      >
                        {embedUrl ? "Watch on YouTube" : "Open Official Portal"}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {openArticle && (
        <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4">
          <div className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#e2e2e2] pb-4">
              <div>
                <span className="font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#c2410c]">
                  {openArticle.category}
                </span>
                <h3 className="mt-1 font-[var(--font-poppins)] text-xl font-semibold text-[#1a2b3c]">
                  {openArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                className="rounded-lg p-1.5 text-[#515969] hover:bg-[#f2f2f2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-5 whitespace-pre-line font-[var(--font-quicksand)] text-sm leading-relaxed text-[#1a2b3c]">
              {openArticle.body || openArticle.excerpt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
