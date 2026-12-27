"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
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

export default function GyanPage() {
  const [tab, setTab] = useState<"articles" | "mantras" | "temples" | "darshan">(
    () => {
      if (typeof window === "undefined") return "articles";
      const t = new URLSearchParams(window.location.search).get("tab");
      return t === "articles" || t === "mantras" || t === "temples" || t === "darshan"
        ? t
        : "articles";
    }
  );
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

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        (a.category || "").toLowerCase().includes(q)
    );
  }, [articles, query]);

  const filteredTemples = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return temples;
    return temples.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        (t.deity || "").toLowerCase().includes(q) ||
        (t.address || "").toLowerCase().includes(q)
    );
  }, [temples, query]);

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

  return (
    <div className="min-h-screen bg-transparent pb-12">
      <div className="bg-gradient-to-br from-[#4f0d18]/90 via-[#380912]/80 to-transparent border-b border-[#e8b84f]/15 pt-6 pb-4">
        <div className="page-x">
          <span className="inline-flex items-center gap-1.5 font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#f4c85b]">
            <BookOpen className="h-3.5 w-3.5" /> Sacred Library
          </span>
          <h1 className="mt-1 font-[var(--font-poppins)] text-[22px] sm:text-[28px] font-bold text-[#fff8ed]">
            Dharmik <span className="text-[#f4c85b]">Gyan, Mantras &amp; Darshan</span>
          </h1>

          {(tab === "articles" || tab === "temples") && (
            <div className="relative mt-4 max-w-xl">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  tab === "articles" ? "Search articles..." : "Search temples or deity..."
                }
                className="w-full h-11 rounded-full border border-[#e7c7a1] bg-white pl-4 pr-11 font-[var(--font-quicksand)] text-[14px] font-medium text-[#4a171b] placeholder:text-[#795b54]/75 shadow-[0_1px_4px_rgba(15,2,6,0.04)] focus:border-[#b77a28] focus:outline-none"
              />
              <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#795b54]" />
            </div>
          )}

          <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {(
              [
                ["articles", `Articles (${articles.length})`],
                ["mantras", `Mantras (${mantras.length})`],
                ["temples", `Temples (${temples.length})`],
                ["darshan", `Live Darshan (${streams.length})`],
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
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-60 rounded-2xl bg-[#e7c7a1] animate-pulse" />
            ))}
          </div>
        ) : tab === "articles" ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.length === 0 ? (
              <p className="text-sm text-[#795b54]">No articles match your search.</p>
            ) : (
              filteredArticles.map((art, idx) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => setOpenArticle(art)}
                  className="text-left flex flex-col overflow-hidden rounded-[16px] bg-white shadow-card-raised hover:shadow-card-raised-hover hover:scale-[1.01] transition-all"
                >
                  <div className="aspect-[48/25] w-full bg-[#f5e7d2]">
                    <SafeImage
                      src={art.coverImageUrl}
                      fallbackSrc={pickFallbackImage(`${art.title} ${art.category || ""}`, idx, "article")}
                      alt={art.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h2 className="line-clamp-2 font-[var(--font-poppins)] text-[15px] leading-[21px] font-semibold text-[#4a171b]">
                      {art.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 font-[var(--font-quicksand)] text-xs text-[#795b54]">
                      {art.excerpt}
                    </p>
                    <div className="mt-auto pt-3 flex items-center gap-2 text-[11px] text-[#795b54]">
                      <span className="capitalize">{art.level || "Guide"}</span>
                      <span>•</span>
                      <span className="rounded-full border border-[#e7c7a1] bg-[#fff4df] px-2.5 py-0.5 font-[var(--font-poppins)] font-medium">
                        {art.category}
                      </span>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        ) : tab === "mantras" ? (
          <div className="grid gap-4 md:grid-cols-2">
            {mantras.length === 0 ? (
              <p className="text-sm text-[#795b54]">No mantras published yet.</p>
            ) : (
              mantras.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-[#e7c7a1] bg-white p-5 shadow-card-raised"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-[var(--font-poppins)] text-lg font-semibold text-[#4a171b]">
                        {m.name}
                      </h2>
                      {m.deity && (
                        <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#fff4df] px-2.5 py-0.5 font-[var(--font-poppins)] text-[11px] font-semibold text-[#641923]">
                          <Sparkles className="h-3 w-3" /> {m.deity}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => copyMantra(m)}
                      aria-label="Copy mantra"
                      className="inline-flex items-center gap-1 rounded-full border border-[#e7c7a1] bg-white px-3 py-1.5 font-[var(--font-poppins)] text-xs font-medium text-[#4a171b] hover:border-[#b77a28]"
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
                    <p className="mt-3 rounded-xl bg-[#fff8ed] border border-[#e7c7a1] p-3 text-base font-medium text-[#26070d]">
                      {m.devanagari}
                    </p>
                  )}
                  {m.transliteration && (
                    <p className="mt-2.5 text-xs italic text-[#795b54]">
                      {m.transliteration}
                    </p>
                  )}
                  <p className="mt-2 font-[var(--font-quicksand)] text-sm text-[#4a171b]">
                    {m.meaning}
                  </p>
                </div>
              ))
            )}
          </div>
        ) : tab === "temples" ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTemples.length === 0 ? (
              <p className="text-sm text-[#795b54]">No temples match your search.</p>
            ) : (
              filteredTemples.map((t, idx) => (
                <div
                  key={t.id}
                  className="overflow-hidden rounded-2xl bg-white shadow-card-raised hover:shadow-card-raised-hover transition-shadow"
                >
                  <div className="aspect-[16/10] bg-[#e7c7a1]">
                    <SafeImage
                      src={t.imageUrl}
                      fallbackSrc={pickFallbackImage(`${t.name} ${t.deity || ""}`, idx, "temple")}
                      alt={t.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h2 className="font-[var(--font-poppins)] text-[16px] font-semibold text-[#4a171b]">
                      {t.name}
                    </h2>
                    {t.deity && (
                      <p className="mt-1 font-[var(--font-poppins)] text-xs font-semibold text-[#641923]">
                        {t.deity}
                      </p>
                    )}
                    {t.address && (
                      <p className="mt-2 inline-flex items-start gap-1 text-xs text-[#795b54]">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#641923]" />
                        {t.address}
                      </p>
                    )}
                    {t.description && (
                      <p className="mt-2 line-clamp-3 font-[var(--font-quicksand)] text-xs text-[#795b54]">
                        {t.description}
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {streams.length === 0 ? (
              <p className="text-sm text-[#795b54]">No live darshan streams available.</p>
            ) : (
              streams.map((s) => {
                const embedUrl = toYouTubeEmbedUrl(s.url);
                return (
                  <div
                    key={s.id}
                    className="overflow-hidden rounded-2xl bg-white shadow-card-raised flex flex-col"
                  >
                    {embedUrl ? (
                      <div className="aspect-video w-full bg-[#4a171b]">
                        <iframe
                          src={embedUrl}
                          title={s.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      </div>
                    ) : (
                      <div className="aspect-video w-full bg-gradient-to-br from-[#4a1017] to-[#26070d] flex flex-col items-center justify-center text-white p-6 text-center">
                        <Radio className="h-10 w-10 mb-2" />
                        <p className="text-xs opacity-90">Official Temple Broadcast Portal</p>
                      </div>
                    )}
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 font-[var(--font-poppins)] text-xs font-semibold text-[#641923]">
                        <Radio className="h-4 w-4 text-red-600" />
                        <span>{s.provider.toUpperCase()}</span>
                      </div>
                      <h2 className="mt-1.5 font-[var(--font-poppins)] text-[16px] font-semibold text-[#4a171b]">
                        {s.title}
                      </h2>
                      {s.templeName && (
                        <p className="mt-1 text-xs font-medium text-[#641923]">
                          {s.templeName}
                        </p>
                      )}
                      {s.scheduleNote && (
                        <p className="mt-2 font-[var(--font-quicksand)] text-xs text-[#795b54]">
                          {s.scheduleNote}
                        </p>
                      )}
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 self-start inline-block rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-5 py-2 font-[var(--font-poppins)] text-xs font-semibold text-[#26070d]"
                      >
                        {embedUrl ? "Watch on YouTube" : "Open Official Portal"}
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {openArticle && (
        <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4">
          <div className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#e7c7a1] pb-4">
              <div>
                <span className="font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#f4c85b]">
                  {openArticle.category}
                </span>
                <h3 className="mt-1 font-[var(--font-poppins)] text-xl font-semibold text-[#4a171b]">
                  {openArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                className="rounded-lg p-1.5 text-[#795b54] hover:bg-[#f5e7d2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-5 whitespace-pre-line font-[var(--font-quicksand)] text-sm leading-relaxed text-[#4a171b]">
              {openArticle.body || openArticle.excerpt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
