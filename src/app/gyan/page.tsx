"use client";

import { useEffect, useState } from "react";
import { BookOpen, Landmark, MapPin, Radio, Sparkles, X } from "lucide-react";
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-r from-[#26070d] via-[#4a1017] to-[#641923] p-8 text-white shadow-lg">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#e8b84f]">
          <BookOpen className="h-3.5 w-3.5" /> Sacred Library
        </span>
        <h1 className="mt-1 font-[var(--font-inria)] text-3xl font-bold sm:text-4xl">
          Dharmik Gyan, Mantras &amp; Temples
        </h1>
        <p className="mt-2 text-sm text-[#f8e8cf]">
          Powered live by Supabase `articles`, `mantras`, `temples`, and
          `live_streams`.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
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

      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-56 rounded-2xl bg-[#f5e7d2]/50 animate-pulse"
            />
          ))}
        </div>
      ) : tab === "articles" ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.length === 0 ? (
            <p className="text-sm text-[#795b54]">No articles published yet.</p>
          ) : (
            articles.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => setOpenArticle(art)}
                className="text-left flex flex-col overflow-hidden rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] shadow-sm hover:border-[#b77a28] transition-all"
              >
                <div className="aspect-[16/10] w-full bg-gradient-to-br from-[#641923] to-[#26070d]">
                  {art.coverImageUrl ? (
                    <img
                      src={art.coverImageUrl}
                      alt={art.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#e8b84f]/70">
                      <BookOpen className="h-10 w-10" />
                    </div>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#b77a28]">
                    {art.category}
                  </span>
                  <h2 className="mt-1 font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                    {art.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-xs text-[#795b54]">
                    {art.excerpt}
                  </p>
                  <span className="mt-auto pt-4 text-xs font-semibold text-[#641923]">
                    Read Article →
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      ) : tab === "mantras" ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {mantras.length === 0 ? (
            <p className="text-sm text-[#795b54]">No mantras published yet.</p>
          ) : (
            mantras.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-[var(--font-inria)] text-xl font-bold text-[#4a171b]">
                    {m.name}
                  </h2>
                  {m.deity && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f8e8cf] px-3 py-0.5 text-[11px] font-semibold text-[#641923]">
                      <Sparkles className="h-3 w-3" /> {m.deity}
                    </span>
                  )}
                </div>
                {m.devanagari && (
                  <p className="mt-3 rounded-xl bg-[#fff8ed] border border-[#e7c7a1] p-3 text-base font-medium text-[#641923]">
                    {m.devanagari}
                  </p>
                )}
                {m.transliteration && (
                  <p className="mt-3 text-xs italic text-[#795b54]">
                    {m.transliteration}
                  </p>
                )}
                <p className="mt-2 text-sm text-[#4a171b]">{m.meaning}</p>
              </div>
            ))
          )}
        </div>
      ) : tab === "temples" ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {temples.length === 0 ? (
            <p className="text-sm text-[#795b54]">No temples published yet.</p>
          ) : (
            temples.map((t) => (
              <div
                key={t.id}
                className="overflow-hidden rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] shadow-sm"
              >
                <div className="aspect-[16/10] bg-gradient-to-br from-[#4a1017] to-[#26070d]">
                  {t.imageUrl ? (
                    <img
                      src={t.imageUrl}
                      alt={t.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#e8b84f]/70">
                      <Landmark className="h-10 w-10" />
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h2 className="font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                    {t.name}
                  </h2>
                  {t.deity && (
                    <p className="mt-1 text-xs font-semibold text-[#b77a28]">
                      {t.deity}
                    </p>
                  )}
                  {t.address && (
                    <p className="mt-2 inline-flex items-start gap-1 text-xs text-[#795b54]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b77a28]" />
                      {t.address}
                    </p>
                  )}
                  {t.description && (
                    <p className="mt-2 line-clamp-3 text-xs text-[#795b54]">
                      {t.description}
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {streams.length === 0 ? (
            <p className="text-sm text-[#795b54]">No live darshan streams available.</p>
          ) : (
            streams.map((s) => (
              <div
                key={s.id}
                className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-5 shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#641923]">
                  <Radio className="h-4 w-4 text-red-600" />
                  <span>{s.provider.toUpperCase()}</span>
                </div>
                <h2 className="mt-2 font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                  {s.title}
                </h2>
                {s.templeName && (
                  <p className="mt-1 text-xs text-[#b77a28]">{s.templeName}</p>
                )}
                {s.scheduleNote && (
                  <p className="mt-2 text-xs text-[#795b54]">{s.scheduleNote}</p>
                )}
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block rounded-full bg-[#641923] px-4 py-2 text-xs font-semibold text-[#fff4df]"
                >
                  Open Broadcast
                </a>
              </div>
            ))
          )}
        </div>
      )}

      {openArticle && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#26070d]/70 p-0 sm:p-4">
          <div className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-[#e7c7a1] bg-[#fffaf1] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#e7c7a1] pb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#b77a28]">
                  {openArticle.category}
                </span>
                <h3 className="mt-1 font-[var(--font-inria)] text-2xl font-bold text-[#4a171b]">
                  {openArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                className="rounded-full p-1 text-[#795b54] hover:bg-[#f8e8cf]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-[#4a171b]">
              {openArticle.body || openArticle.excerpt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
