"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Gift, HeartHandshake, X } from "lucide-react";
import {
  createBhetContribution,
  getSevaCampaigns,
  type SevaCampaign,
} from "@/lib/api";
import { useAuth } from "@/components/pratha/AuthContext";

const AMOUNTS = [101, 251, 501, 1100, 2100];

export default function BhetPage() {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState<SevaCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<SevaCampaign | null>(null);
  const [amount, setAmount] = useState(501);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [successId, setSuccessId] = useState("");

  useEffect(() => {
    getSevaCampaigns()
      .then((rows) => setCampaigns(rows))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load Bhet offerings.")
      )
      .finally(() => setLoading(false));
  }, []);

  async function handleOffer(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSubmitError("");
    setSubmitting(true);
    try {
      const res = await createBhetContribution({
        amountRupees: amount,
        campaignId: selected.id,
        gaushalaId: selected.gaushalaId,
        message: message.trim() || undefined,
      });
      setSuccessId(res.id);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Offering failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-r from-[#26070d] via-[#4a1017] to-[#641923] p-8 text-white shadow-lg">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#e8b84f]">
          <Gift className="h-3.5 w-3.5" /> Sacred Chadhawa &amp; Bhet
        </span>
        <h1 className="mt-2 font-[var(--font-inria)] text-3xl font-bold sm:text-4xl">
          Offer Bhet &amp; Temple Seva
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#f8e8cf]">
          100% hosted inside Pratha and backed by Supabase `seva_campaigns` — zero
          external redirects.
        </p>
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-72 rounded-2xl border border-[#e7c7a1] bg-[#f5e7d2]/50 animate-pulse"
            />
          ))}
        </div>
      ) : campaigns.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-12 text-center text-sm text-[#795b54]">
          No active Bhet campaigns available right now.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((c) => {
            const pct =
              c.goalRupees && c.goalRupees > 0
                ? Math.min(100, Math.round(((c.raisedRupees || 0) / c.goalRupees) * 100))
                : 0;
            return (
              <div
                key={c.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] shadow-sm hover:border-[#b77a28] transition-all"
              >
                <div className="aspect-[16/10] bg-gradient-to-br from-[#4a1017] to-[#26070d]">
                  {c.imageUrl ? (
                    <img
                      src={c.imageUrl}
                      alt={c.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#e8b84f]/70">
                      <HeartHandshake className="h-12 w-12" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                    {c.title}
                  </h2>
                  {c.description && (
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#795b54]">
                      {c.description}
                    </p>
                  )}
                  {c.goalRupees ? (
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-[#795b54] mb-1">
                        <span>
                          ₹{(c.raisedRupees || 0).toLocaleString("en-IN")} raised
                        </span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#f5e7d2]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#b77a28] to-[#e8b84f]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(c);
                      setSuccessId("");
                      setSubmitError("");
                    }}
                    className="mt-5 w-full rounded-full bg-[#641923] py-2.5 text-xs font-semibold text-[#fff4df] hover:bg-[#b77a28] hover:text-[#26070d] transition-colors"
                  >
                    Offer Bhet Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#26070d]/70 p-0 sm:p-4">
          <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl border border-[#e7c7a1] bg-[#fffaf1] p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#e7c7a1]">
              <h3 className="font-[var(--font-inria)] text-xl font-bold text-[#4a171b]">
                Offer Bhet
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full p-1 text-[#795b54] hover:bg-[#f8e8cf]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {successId ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#2D5A43]" />
                <h4 className="font-[var(--font-inria)] text-2xl font-bold text-[#4a171b]">
                  Bhet Recorded
                </h4>
                <p className="text-sm text-[#795b54]">
                  Thank you for offering <strong>₹{amount}</strong> toward{" "}
                  <strong>{selected.title}</strong>.
                </p>
                <p className="text-xs text-[#947871]">
                  Reference: {successId.slice(0, 8)}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="mt-2 rounded-full bg-[#641923] px-6 py-2.5 text-sm font-semibold text-[#fff4df]"
                >
                  Done
                </button>
              </div>
            ) : !user ? (
              <div className="py-6 text-center space-y-3">
                <p className="text-sm text-[#4a171b]">
                  Please sign in to record your Bhet offering in Supabase.
                </p>
                <Link
                  href="/profile"
                  className="inline-block rounded-full bg-[#641923] px-6 py-2.5 text-sm font-semibold text-[#fff4df]"
                >
                  Sign In
                </Link>
              </div>
            ) : (
              <form onSubmit={handleOffer} className="mt-4 space-y-4">
                <p className="text-sm font-semibold text-[#4a171b]">{selected.title}</p>
                <div className="grid grid-cols-3 gap-2">
                  {AMOUNTS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(val)}
                      className={`rounded-xl border py-2 text-sm font-semibold ${
                        amount === val
                          ? "border-[#641923] bg-[#641923] text-[#fff4df]"
                          : "border-[#e7c7a1] bg-white text-[#4a171b]"
                      }`}
                    >
                      ₹{val}
                    </button>
                  ))}
                  <input
                    type="number"
                    min={11}
                    value={amount}
                    onChange={(e) => setAmount(Math.max(11, Number(e.target.value) || 0))}
                    className="rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b]"
                    placeholder="Custom"
                  />
                </div>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Optional prayer or family dedication..."
                  className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b]"
                />
                {submitError && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                    {submitError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-gradient-to-r from-[#641923] to-[#4a1017] py-3 text-sm font-semibold text-[#fff4df]"
                >
                  {submitting ? "Recording..." : `Offer ₹${amount}`}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
