"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Gift, MapPin, Sparkles, X } from "lucide-react";
import {
  createBhetContribution,
  createChadhavaOrder,
  getChadhavaItems,
  getSevaCampaigns,
  type ChadhavaItem,
  type SevaCampaign,
} from "@/lib/api";
import { useAuth } from "@/components/pratha/AuthContext";
import { pickFallbackImage } from "@/lib/images";
import { SafeImage } from "@/components/pratha/SafeImage";

const AMOUNTS = [101, 251, 501, 1100, 2100];

function makeChadhavaRef(): string {
  return `PRT-CH-${Date.now().toString(36).toUpperCase()}`;
}

export default function BhetPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<"chadhava" | "seva">("chadhava");
  const [chadhavaItems, setChadhavaItems] = useState<ChadhavaItem[]>([]);
  const [campaigns, setCampaigns] = useState<SevaCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Seva Campaign Modal State
  const [selectedCampaign, setSelectedCampaign] = useState<SevaCampaign | null>(null);
  const [amount, setAmount] = useState(501);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [successId, setSuccessId] = useState("");

  // Chadhava Order Modal State
  const [selectedChadhava, setSelectedChadhava] = useState<ChadhavaItem | null>(null);
  const [devoteeName, setDevoteeName] = useState("");
  const [gotra, setGotra] = useState("");
  const [prayerNote, setPrayerNote] = useState("");
  const [offeringDate, setOfferingDate] = useState(() =>
    new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  );
  const [chadhavaRef, setChadhavaRef] = useState("");

  useEffect(() => {
    Promise.allSettled([getChadhavaItems(), getSevaCampaigns()])
      .then(([cRes, sRes]) => {
        if (cRes.status === "fulfilled") setChadhavaItems(cRes.value);
        if (sRes.status === "fulfilled") setCampaigns(sRes.value);
      })
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load Bhet offerings.")
      )
      .finally(() => setLoading(false));
  }, []);

  async function handleOfferSeva(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedCampaign) return;
    setSubmitError("");
    setSubmitting(true);
    try {
      const res = await createBhetContribution({
        amountRupees: amount,
        campaignId: selectedCampaign.id,
        gaushalaId: selectedCampaign.gaushalaId,
        message: message.trim() || undefined,
      });
      setSuccessId(res.id);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Offering failed.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleOrderChadhava(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedChadhava || !devoteeName.trim()) return;
    setSubmitError("");
    setSubmitting(true);
    try {
      const created = await createChadhavaOrder({
        orderRef: makeChadhavaRef(),
        itemId: selectedChadhava.id,
        devoteeName: devoteeName.trim(),
        gotra: gotra.trim() || undefined,
        prayerNote: prayerNote.trim() || undefined,
        offeringDate,
        amountRupees: selectedChadhava.priceRupees,
      });
      setChadhavaRef(created.orderRef);
      setDevoteeName("");
      setGotra("");
      setPrayerNote("");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Could not record Chadhava offering."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#fffaf2] pb-12">
      <div className="bg-gradient-to-b from-[#fce4ec] via-[#fdf4e7] to-[#fffaf2] pt-6 pb-4">
        <div className="page-x">
          <span className="inline-flex items-center gap-1.5 font-[var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#c2410c]">
            <Gift className="h-3.5 w-3.5" /> Sacred Chadhawa &amp; Bhet
          </span>
          <h1 className="mt-1 font-[var(--font-poppins)] text-[22px] sm:text-[28px] font-semibold text-[#1a2b3c]">
            Offer <span className="text-[#c2410c]">Bhet &amp; Temple Seva</span>
          </h1>
          <p className="mt-1 font-[var(--font-quicksand)] text-[14px] sm:text-[15px] font-medium text-[#515969]">
            Participate in live temple Chadhava offerings, Gau Seva, and Annadanam campaigns.
          </p>

          <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => setTab("chadhava")}
              className={`shrink-0 rounded-full px-4 py-1.5 font-[var(--font-poppins)] text-[12px] font-semibold transition-all ${
                tab === "chadhava"
                  ? "bg-gradient-to-r from-[#ff9800] to-[#ea5c26] text-white shadow-xs"
                  : "border border-[#e2e2e2] bg-white text-[#1a2b3c] hover:border-[#ff9800]"
              }`}
            >
              Chadhava Offerings ({chadhavaItems.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("seva")}
              className={`shrink-0 rounded-full px-4 py-1.5 font-[var(--font-poppins)] text-[12px] font-semibold transition-all ${
                tab === "seva"
                  ? "bg-gradient-to-r from-[#ff9800] to-[#ea5c26] text-white shadow-xs"
                  : "border border-[#e2e2e2] bg-white text-[#1a2b3c] hover:border-[#ff9800]"
              }`}
            >
              Seva Campaigns ({campaigns.length})
            </button>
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
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 rounded-2xl bg-[#f2eee8] animate-pulse" />
            ))}
          </div>
        ) : tab === "chadhava" ? (
          chadhavaItems.length === 0 ? (
            <div className="rounded-2xl border border-[#f2eee8] bg-white p-12 text-center text-sm text-[#515969]">
              No Chadhava offerings available right now.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {chadhavaItems.map((item, idx) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-card-raised hover:shadow-card-raised-hover transition-shadow"
                >
                  <div className="relative aspect-[16/10] bg-[#f2eee8]">
                    <SafeImage
                      src={item.imageUrl}
                      fallbackSrc={pickFallbackImage(`${item.title} ${item.templeLabel}`, idx, "seva")}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    {item.benefitTag && (
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-0.5 font-[var(--font-poppins)] text-[10px] font-semibold text-white backdrop-blur-xs">
                        <Sparkles className="h-3 w-3 text-[#ffd27a]" />
                        {item.benefitTag}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h2 className="font-[var(--font-poppins)] text-[16px] font-semibold text-[#1a2b3c]">
                      {item.title}
                    </h2>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#c2410c]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      {item.templeLabel}
                    </p>
                    <p className="mt-2 line-clamp-3 font-[var(--font-quicksand)] text-[13px] leading-relaxed text-[#515969]">
                      {item.description}
                    </p>
                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#f2eee8] mt-4">
                      <span className="font-[var(--font-inria)] text-[19px] font-bold text-[#1a2b3c]">
                        ₹{item.priceRupees.toLocaleString("en-IN")}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedChadhava(item);
                          setChadhavaRef("");
                          setSubmitError("");
                        }}
                        className="rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] px-5 py-2 font-[var(--font-poppins)] text-[12px] font-semibold text-white hover:brightness-105 transition-all"
                      >
                        Offer Chadhava
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )
        ) : campaigns.length === 0 ? (
          <div className="rounded-2xl border border-[#f2eee8] bg-white p-12 text-center text-sm text-[#515969]">
            No active Seva campaigns available right now.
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
                  <div className="aspect-[16/10] bg-[#f2eee8]">
                    <SafeImage
                      src={c.imageUrl}
                      fallbackSrc={pickFallbackImage(c.title, idx, "seva")}
                      alt={c.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h2 className="font-[var(--font-poppins)] text-[16px] font-semibold text-[#1a2b3c]">
                      {c.title}
                    </h2>
                    {c.description && (
                      <p className="mt-1.5 line-clamp-3 font-[var(--font-quicksand)] text-[13px] leading-relaxed text-[#515969]">
                        {c.description}
                      </p>
                    )}
                    {c.goalRupees ? (
                      <div className="mt-4">
                        <div className="mb-1 flex justify-between font-[var(--font-poppins)] text-[11px] font-semibold text-[#515969]">
                          <span>
                            ₹{(c.raisedRupees || 0).toLocaleString("en-IN")} raised
                          </span>
                          <span className="text-[#c2410c]">{pct}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#f2eee8]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCampaign(c);
                        setSuccessId("");
                        setSubmitError("");
                      }}
                      className="mt-5 w-full rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] py-2.5 font-[var(--font-poppins)] text-[13px] font-semibold text-white hover:brightness-105 transition-all"
                    >
                      Offer Seva Now
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Chadhava Order Modal */}
      {selectedChadhava && (
        <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4">
          <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e2e2]">
              <h3 className="font-[var(--font-poppins)] text-lg font-semibold text-[#1a2b3c]">
                Offer Chadhava
              </h3>
              <button
                type="button"
                onClick={() => setSelectedChadhava(null)}
                className="rounded-lg p-1.5 text-[#515969] hover:bg-[#f2f2f2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {chadhavaRef ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h4 className="font-[var(--font-poppins)] text-xl font-bold text-[#1a2b3c]">
                  Chadhava Recorded
                </h4>
                <p className="text-sm text-[#515969]">
                  <strong>{selectedChadhava.title}</strong> saved in your account.
                </p>
                <p className="text-xs font-semibold text-[#c2410c]">
                  Ref: {chadhavaRef}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedChadhava(null)}
                  className="mt-2 rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] px-7 py-2.5 font-[var(--font-poppins)] text-sm font-semibold text-white"
                >
                  Done
                </button>
              </div>
            ) : !user ? (
              <div className="py-6 text-center space-y-3">
                <p className="text-sm text-[#1a2b3c]">
                  Please sign in to record your Chadhava offering.
                </p>
                <Link
                  href="/profile"
                  className="inline-block rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] px-7 py-2.5 font-[var(--font-poppins)] text-sm font-semibold text-white"
                >
                  Sign In
                </Link>
              </div>
            ) : (
              <form onSubmit={handleOrderChadhava} className="mt-4 space-y-3.5">
                <div className="rounded-xl bg-[#fffaf2] border border-[#f2eee8] p-3">
                  <p className="font-[var(--font-poppins)] text-sm font-semibold text-[#1a2b3c]">
                    {selectedChadhava.title}
                  </p>
                  <p className="text-xs text-[#c2410c] font-semibold mt-0.5">
                    ₹{selectedChadhava.priceRupees.toLocaleString("en-IN")} · {selectedChadhava.templeLabel}
                  </p>
                </div>
                <input
                  type="text"
                  required
                  value={devoteeName}
                  onChange={(e) => setDevoteeName(e.target.value)}
                  placeholder="Devotee Name (Sankalpa) *"
                  className="w-full rounded-xl border border-[#e2e2e2] bg-white px-3.5 py-2.5 text-sm text-[#1a2b3c] focus:border-[#ff9800] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={gotra}
                    onChange={(e) => setGotra(e.target.value)}
                    placeholder="Gotra (optional)"
                    className="w-full rounded-xl border border-[#e2e2e2] bg-white px-3.5 py-2.5 text-sm text-[#1a2b3c] focus:border-[#ff9800] focus:outline-none"
                  />
                  <input
                    type="date"
                    required
                    value={offeringDate}
                    onChange={(e) => setOfferingDate(e.target.value)}
                    className="w-full rounded-xl border border-[#e2e2e2] bg-white px-3 py-2.5 text-sm text-[#1a2b3c] focus:border-[#ff9800] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  value={prayerNote}
                  onChange={(e) => setPrayerNote(e.target.value)}
                  placeholder="Optional prayer or family dedication..."
                  className="w-full rounded-xl border border-[#e2e2e2] bg-white px-3.5 py-2 text-sm text-[#1a2b3c] focus:border-[#ff9800] focus:outline-none"
                />
                {submitError && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                    {submitError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] py-3 font-[var(--font-poppins)] text-sm font-semibold text-white"
                >
                  {submitting
                    ? "Recording..."
                    : `Confirm Chadhava · ₹${selectedChadhava.priceRupees.toLocaleString("en-IN")}`}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Seva Campaign Modal */}
      {selectedCampaign && (
        <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4">
          <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e2e2]">
              <h3 className="font-[var(--font-poppins)] text-lg font-semibold text-[#1a2b3c]">
                Offer Seva
              </h3>
              <button
                type="button"
                onClick={() => setSelectedCampaign(null)}
                className="rounded-lg p-1.5 text-[#515969] hover:bg-[#f2f2f2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {successId ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h4 className="font-[var(--font-poppins)] text-xl font-bold text-[#1a2b3c]">
                  Seva Recorded
                </h4>
                <p className="text-sm text-[#515969]">
                  Thank you for offering <strong>₹{amount}</strong> toward{" "}
                  <strong>{selectedCampaign.title}</strong>.
                </p>
                <p className="text-xs text-[#515969]">
                  Reference: {successId.slice(0, 8)}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCampaign(null)}
                  className="mt-2 rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] px-7 py-2.5 font-[var(--font-poppins)] text-sm font-semibold text-white"
                >
                  Done
                </button>
              </div>
            ) : !user ? (
              <div className="py-6 text-center space-y-3">
                <p className="text-sm text-[#1a2b3c]">
                  Please sign in to record your Seva offering.
                </p>
                <Link
                  href="/profile"
                  className="inline-block rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] px-7 py-2.5 font-[var(--font-poppins)] text-sm font-semibold text-white"
                >
                  Sign In
                </Link>
              </div>
            ) : (
              <form onSubmit={handleOfferSeva} className="mt-4 space-y-4">
                <p className="font-[var(--font-poppins)] text-sm font-semibold text-[#1a2b3c]">
                  {selectedCampaign.title}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {AMOUNTS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(val)}
                      className={`rounded-xl border py-2 font-[var(--font-poppins)] text-sm font-semibold ${
                        amount === val
                          ? "border-transparent bg-gradient-to-r from-[#ff9800] to-[#ea5c26] text-white"
                          : "border-[#e2e2e2] bg-white text-[#1a2b3c]"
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
                    className="rounded-xl border border-[#e2e2e2] bg-white px-3 py-2 text-sm text-[#1a2b3c] focus:border-[#ff9800] focus:outline-none"
                    placeholder="Custom"
                  />
                </div>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Optional prayer or family dedication..."
                  className="w-full rounded-xl border border-[#e2e2e2] bg-white px-3 py-2 text-sm text-[#1a2b3c] focus:border-[#ff9800] focus:outline-none"
                />
                {submitError && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                    {submitError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] py-3 font-[var(--font-poppins)] text-sm font-semibold text-white"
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
