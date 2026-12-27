"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Gift, X } from "lucide-react";
import {
  createBhetContribution,
  getSevaCampaigns,
  type SevaCampaign,
} from "@/lib/api";
import { useAuth } from "@/components/pratha/AuthContext";
import { pickFallbackImage } from "@/lib/images";
import { SafeImage } from "@/components/pratha/SafeImage";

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
    <div className="min-h-screen bg-transparent pb-12">
      <div className="bg-gradient-to-br from-[#4f0d18]/90 via-[#380912]/80 to-transparent border-b border-[#e8b84f]/15 pt-6 pb-5">
        <div className="page-x">
          <span className="inline-flex items-center gap-1.5 font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#f4c85b]">
            <Gift className="h-3.5 w-3.5" /> Sacred Chadhawa &amp; Bhet
          </span>
          <h1 className="mt-1 font-[var(--font-poppins)] text-[22px] sm:text-[28px] font-bold text-[#fff8ed]">
            Offer <span className="text-[#f4c85b]">Bhet &amp; Temple Seva</span>
          </h1>
          <p className="mt-1 font-[var(--font-quicksand)] text-[14px] sm:text-[15px] font-medium text-[#795b54]">
            Participate in Gau Seva, Annadanam, and sacred temple offerings directly on Pratha.
          </p>
        </div>
      </div>

      <div className="page-x pt-3">
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 rounded-2xl bg-[#e7c7a1] animate-pulse" />
            ))}
          </div>
        ) : campaigns.length === 0 ? (
          <div className="rounded-2xl border border-[#e7c7a1] bg-white p-12 text-center text-sm text-[#795b54]">
            No active Bhet campaigns available right now.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((c, idx) => {
              const pct =
                c.goalRupees && c.goalRupees > 0
                  ? Math.min(100, Math.round(((c.raisedRupees || 0) / c.goalRupees) * 100))
                  : 0;
              return (
                <article
                  key={c.id}
                  className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-card-raised hover:shadow-card-raised-hover transition-shadow"
                >
                  <div className="aspect-[16/10] bg-[#e7c7a1]">
                    <SafeImage
                      src={c.imageUrl}
                      fallbackSrc={pickFallbackImage(c.title, idx, "seva")}
                      alt={c.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h2 className="font-[var(--font-poppins)] text-[16px] font-semibold text-[#4a171b]">
                      {c.title}
                    </h2>
                    {c.description && (
                      <p className="mt-1.5 line-clamp-3 font-[var(--font-quicksand)] text-[13px] leading-relaxed text-[#795b54]">
                        {c.description}
                      </p>
                    )}
                    {c.goalRupees ? (
                      <div className="mt-4">
                        <div className="mb-1 flex justify-between font-[var(--font-poppins)] text-[11px] font-semibold text-[#795b54]">
                          <span>
                            ₹{(c.raisedRupees || 0).toLocaleString("en-IN")} raised
                          </span>
                          <span className="text-[#641923]">{pct}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#e7c7a1]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838]"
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
                      className="mt-5 w-full rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] py-2.5 font-[var(--font-poppins)] text-[13px] font-semibold text-[#26070d] hover:brightness-105 transition-all"
                    >
                      Offer Bhet Now
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4">
          <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#e7c7a1]">
              <h3 className="font-[var(--font-poppins)] text-lg font-semibold text-[#4a171b]">
                Offer Bhet
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-[#795b54] hover:bg-[#f5e7d2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {successId ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h4 className="font-[var(--font-poppins)] text-xl font-bold text-[#4a171b]">
                  Bhet Recorded
                </h4>
                <p className="text-sm text-[#795b54]">
                  Thank you for offering <strong>₹{amount}</strong> toward{" "}
                  <strong>{selected.title}</strong>.
                </p>
                <p className="text-xs text-[#795b54]">
                  Reference: {successId.slice(0, 8)}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="mt-2 rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-7 py-2.5 font-[var(--font-poppins)] text-sm font-semibold text-[#26070d]"
                >
                  Done
                </button>
              </div>
            ) : !user ? (
              <div className="py-6 text-center space-y-3">
                <p className="text-sm text-[#4a171b]">
                  Please sign in to record your Bhet offering.
                </p>
                <Link
                  href="/profile"
                  className="inline-block rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-7 py-2.5 font-[var(--font-poppins)] text-sm font-semibold text-[#26070d]"
                >
                  Sign In
                </Link>
              </div>
            ) : (
              <form onSubmit={handleOffer} className="mt-4 space-y-4">
                <p className="font-[var(--font-poppins)] text-sm font-semibold text-[#4a171b]">
                  {selected.title}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {AMOUNTS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(val)}
                      className={`rounded-xl border py-2 font-[var(--font-poppins)] text-sm font-semibold ${
                        amount === val
                          ? "border-transparent bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] text-[#26070d]"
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
                    className="rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b] focus:border-[#b77a28] focus:outline-none"
                    placeholder="Custom"
                  />
                </div>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Optional prayer or family dedication..."
                  className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b] focus:border-[#b77a28] focus:outline-none"
                />
                {submitError && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                    {submitError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] py-3 font-[var(--font-poppins)] text-sm font-semibold text-[#26070d]"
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
