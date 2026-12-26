"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, MapPin, Minus, Plus, X } from "lucide-react";
import { createPujaBooking, type Puja } from "@/lib/api";
import { useAuth } from "./AuthContext";

interface Props {
  puja: Puja;
  onClose: () => void;
}

export function PujaBookingModal({ puja, onClose }: Props) {
  const { user } = useAuth();
  const [minDate] = useState(() =>
    new Date(Date.now() + (puja.leadTimeDays || 1) * 86400000)
      .toISOString()
      .slice(0, 10)
  );

  const [bookingDate, setBookingDate] = useState(minDate);
  const [sankalpaName, setSankalpaName] = useState("");
  const [gotra, setGotra] = useState("");
  const [nakshatra, setNakshatra] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [prasadam, setPrasadam] = useState<"post" | "collect" | "none">("post");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    bookingId: string;
    confirmationRef?: string;
    status?: string;
    amountRupees?: number;
  } | null>(null);

  const total = puja.priceRupees * quantity;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!sankalpaName.trim()) {
      setError("Please enter the devotee name for Sankalpa.");
      return;
    }
    if (puja.requiresNakshatra && !nakshatra.trim()) {
      setError("This offering requires your Nakshatra (birth star).");
      return;
    }
    setSubmitting(true);
    try {
      const res = await createPujaBooking({
        pujaId: puja.id,
        bookingDate,
        sankalpaName: sankalpaName.trim(),
        gotra: gotra.trim() || undefined,
        nakshatra: nakshatra.trim() || undefined,
        quantity,
        notes: notes.trim() || undefined,
        prasadam,
      });
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4">
      <div className="relative w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-[#e2e2e2] bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#e2e2e2] bg-white px-5 py-4">
          <h2 className="font-[var(--font-poppins)] text-lg font-semibold text-[#1a2b3c]">
            {result ? "Booking Confirmed" : "Book Puja"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-[#515969] hover:bg-[#f2f2f2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {result ? (
            <div className="text-center py-4 space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EBF3EE] text-[#2D5A43]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-[var(--font-inria)] text-2xl font-bold text-[#4a171b]">
                  Sankalpa Recorded
                </h3>
                <p className="mt-1 text-sm text-[#795b54]">
                  Your booking for <strong>{puja.title}</strong> is saved in Supabase.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] p-4 text-left text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#795b54]">Reference</span>
                  <span className="font-semibold text-[#641923]">
                    {result.confirmationRef || result.bookingId.slice(0, 8)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#795b54]">Status</span>
                  <span className="rounded-full bg-[#f8e8cf] px-2.5 py-0.5 text-xs font-semibold text-[#641923]">
                    {result.status || "confirmed"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#795b54]">Date</span>
                  <span className="font-medium text-[#4a171b]">{bookingDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#795b54]">Amount</span>
                  <span className="font-semibold text-[#4a171b]">
                    {total === 0 ? "Free Seva" : `₹${total.toLocaleString("en-IN")}`}
                  </span>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Link
                  href="/profile"
                  className="flex-1 rounded-full border border-[#641923] px-4 py-2.5 text-center text-sm font-semibold text-[#641923] hover:bg-[#f8e8cf]"
                >
                  View Bookings
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-full bg-[#641923] px-4 py-2.5 text-sm font-semibold text-[#fff4df]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-2xl border border-[#e7c7a1] bg-[#fff8ed] p-4">
                <h3 className="font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                  {puja.title}
                </h3>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#795b54]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#b77a28]" />
                    {puja.templeName}
                  </span>
                  {puja.durationStr && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#b77a28]" />
                      {puja.durationStr}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-lg font-bold text-[#641923]">
                  {puja.priceRupees === 0
                    ? "Free Offering"
                    : `₹${puja.priceRupees.toLocaleString("en-IN")}`}
                </p>
              </div>

              {!user ? (
                <div className="rounded-2xl border border-[#e7c7a1] bg-[#f8e8cf]/50 p-5 text-center space-y-3">
                  <p className="text-sm font-medium text-[#4a171b]">
                    Please sign in to save your Sankalpa and receive booking confirmation.
                  </p>
                  <Link
                    href="/profile"
                    onClick={onClose}
                    className="inline-block rounded-full bg-[#641923] px-6 py-2.5 text-sm font-semibold text-[#fff4df]"
                  >
                    Sign In / Create Account
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#4a171b] mb-1">
                        Puja Date *
                      </label>
                      <input
                        type="date"
                        min={minDate}
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        required
                        className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b] focus:border-[#641923] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4a171b] mb-1">
                        Quantity
                      </label>
                      <div className="flex items-center justify-between rounded-xl border border-[#e7c7a1] bg-white px-3 py-1.5">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="rounded-lg p-1 hover:bg-[#f8e8cf]"
                        >
                          <Minus className="h-4 w-4 text-[#641923]" />
                        </button>
                        <span className="text-sm font-semibold text-[#4a171b]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                          className="rounded-lg p-1 hover:bg-[#f8e8cf]"
                        >
                          <Plus className="h-4 w-4 text-[#641923]" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4a171b] mb-1">
                      Devotee Name (Sankalpa) *
                    </label>
                    <input
                      type="text"
                      value={sankalpaName}
                      onChange={(e) => setSankalpaName(e.target.value)}
                      placeholder="Full name for sankalpa"
                      required
                      className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b] focus:border-[#641923] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#4a171b] mb-1">
                        Gotra
                      </label>
                      <input
                        type="text"
                        value={gotra}
                        onChange={(e) => setGotra(e.target.value)}
                        placeholder="e.g., Kashyap"
                        className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b] focus:border-[#641923] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4a171b] mb-1">
                        Nakshatra {puja.requiresNakshatra ? "*" : ""}
                      </label>
                      <input
                        type="text"
                        value={nakshatra}
                        onChange={(e) => setNakshatra(e.target.value)}
                        placeholder="e.g., Rohini"
                        required={puja.requiresNakshatra}
                        className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b] focus:border-[#641923] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4a171b] mb-1">
                      Prasadam Delivery
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          ["post", "Home Delivery"],
                          ["collect", "Temple Pickup"],
                          ["none", "E-Blessing"],
                        ] as const
                      ).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setPrasadam(val)}
                          className={`rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                            prasadam === val
                              ? "border-[#641923] bg-[#641923] text-[#fff4df]"
                              : "border-[#e7c7a1] bg-white text-[#4a171b] hover:bg-[#f8e8cf]"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4a171b] mb-1">
                      Special Prayer / Note
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Optional family prayers or instructions"
                      className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b] focus:border-[#641923] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] py-3 font-[var(--font-poppins)] text-sm font-semibold text-white shadow-md hover:brightness-105 disabled:opacity-60 transition-all"
                  >
                    {submitting
                      ? "Booking in progress..."
                      : total === 0
                        ? "Confirm Free Puja"
                        : `Confirm Booking · ₹${total.toLocaleString("en-IN")}`}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
