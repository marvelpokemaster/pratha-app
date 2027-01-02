"use client";

import { useEffect, useState } from "react";
import { Calendar, LogOut, Plus, User, Users } from "lucide-react";
import { useAuth } from "@/components/pratha/AuthContext";
import {
  addFamilyMember,
  getFamilyMembers,
  getMyBookings,
  getMyChadhavaOrders,
  getMyProfile,
  getMyStoreOrders,
  updateMyProfile,
  type ChadhavaOrderRecord,
  type FamilyMember,
  type PujaBooking,
  type StoreOrderRecord,
  type UserProfile,
} from "@/lib/api";

export default function ProfilePage() {
  const { user, loading, signIn, signUp, signOut, resetPassword } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup" | "reset">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [authMsg, setAuthMsg] = useState("");
  const [authErr, setAuthErr] = useState("");
  const [busy, setBusy] = useState(false);

  const [tab, setTab] = useState<"bookings" | "orders" | "profile" | "family">("bookings");
  const [bookings, setBookings] = useState<PujaBooking[]>([]);
  const [chadhavaOrders, setChadhavaOrders] = useState<ChadhavaOrderRecord[]>([]);
  const [storeOrders, setStoreOrders] = useState<StoreOrderRecord[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [family, setFamily] = useState<FamilyMember[]>([]);
  const [saveMsg, setSaveMsg] = useState("");
  const [famName, setFamName] = useState("");
  const [famRel, setFamRel] = useState("Family");
  const [famGotra, setFamGotra] = useState("");

  useEffect(() => {
    if (!user) return;
    Promise.allSettled([
      getMyBookings(),
      getMyChadhavaOrders(),
      getMyStoreOrders(),
      getMyProfile(),
      getFamilyMembers(),
    ]).then(([b, ch, st, p, f]) => {
      if (b.status === "fulfilled") setBookings(b.value);
      if (ch.status === "fulfilled") setChadhavaOrders(ch.value);
      if (st.status === "fulfilled") setStoreOrders(st.value);
      if (p.status === "fulfilled" && p.value) setProfile(p.value);
      if (f.status === "fulfilled") setFamily(f.value);
    });
  }, [user]);

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    setAuthErr("");
    setAuthMsg("");
    setBusy(true);
    try {
      if (mode === "signin") {
        await signIn(email, password);
      } else if (mode === "signup") {
        const msg = await signUp(email, password, name);
        setAuthMsg(msg);
      } else {
        await resetPassword(email);
        setAuthMsg("Password reset link sent to your email.");
      }
    } catch (err) {
      setAuthErr(err instanceof Error ? err.message : "Authentication error.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !profile) return;
    setSaveMsg("");
    try {
      await updateMyProfile(user.id, profile);
      setSaveMsg("Profile saved.");
    } catch (err) {
      setSaveMsg(err instanceof Error ? err.message : "Failed to save profile.");
    }
  }

  async function handleAddFamily(e: React.FormEvent) {
    e.preventDefault();
    if (!famName.trim()) return;
    try {
      const created = await addFamilyMember({
        name: famName.trim(),
        relation: famRel,
        gotra: famGotra.trim() || undefined,
      });
      setFamily((prev) => [...prev, created]);
      setFamName("");
      setFamGotra("");
    } catch {
      // handled silently if unauthenticated
    }
  }

  if (loading) {
    return (
      <div className="page-x py-16 text-center text-sm text-[#515969]">
        Restoring your session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-gradient-to-b from-[#fce4ec] via-[#fdf4e7] to-[#fffaf2] px-4 py-12 flex items-start justify-center">
        <div className="w-full max-w-md rounded-3xl border border-[#f2eee8] bg-white p-7 shadow-card-raised">
          <div className="text-center">
            <img
              src="/logo.png"
              alt="Pratha"
              className="mx-auto h-14 w-14 rounded-2xl bg-[#26070d] p-2 object-contain"
            />
            <h1 className="mt-4 font-[var(--font-poppins)] text-2xl font-semibold text-[#1a2b3c]">
              {mode === "signin"
                ? "Welcome to Pratha"
                : mode === "signup"
                  ? "Create Account"
                  : "Reset Password"}
            </h1>
            <p className="mt-1 font-[var(--font-quicksand)] text-xs font-medium text-[#515969]">
              Manage your puja bookings, orders &amp; family gotra
            </p>
          </div>

          <form onSubmit={handleAuth} className="mt-6 space-y-3.5">
            {mode === "signup" && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-[#e2e2e2] bg-white px-4 py-2.5 text-sm text-[#1a2b3c] focus:border-[#ff9800] focus:outline-none"
              />
            )}
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-[#e2e2e2] bg-white px-4 py-2.5 text-sm text-[#1a2b3c] focus:border-[#ff9800] focus:outline-none"
            />
            {mode !== "reset" && (
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-[#e2e2e2] bg-white px-4 py-2.5 text-sm text-[#1a2b3c] focus:border-[#ff9800] focus:outline-none"
              />
            )}
            {authErr && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                {authErr}
              </p>
            )}
            {authMsg && (
              <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-700">
                {authMsg}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] py-3 font-[var(--font-poppins)] text-sm font-semibold text-white"
            >
              {busy
                ? "Please wait..."
                : mode === "signin"
                  ? "Login"
                  : mode === "signup"
                    ? "Create Account"
                    : "Send Reset Link"}
            </button>
          </form>

          <div className="mt-5 flex justify-center gap-4 font-[var(--font-poppins)] text-xs font-medium text-[#c2410c]">
            {mode !== "signin" && (
              <button type="button" onClick={() => setMode("signin")} className="hover:underline">
                Login
              </button>
            )}
            {mode !== "signup" && (
              <button type="button" onClick={() => setMode("signup")} className="hover:underline">
                Create Account
              </button>
            )}
            {mode !== "reset" && (
              <button type="button" onClick={() => setMode("reset")} className="hover:underline">
                Forgot Password?
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffaf2] pb-12">
      <div className="page-x pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#c20863] to-[#e56700] p-6 text-white shadow-md">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#c2410c]">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-[var(--font-poppins)] text-xl font-semibold">
                {profile?.displayName || user.email}
              </h1>
              <p className="text-xs text-white/85">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => signOut()}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-[var(--font-poppins)] text-xs font-semibold text-[#c2410c]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>

        <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {(
            [
              ["bookings", `My Bookings (${bookings.length})`],
              ["orders", `Orders (${chadhavaOrders.length + storeOrders.length})`],
              ["profile", "Profile & Janma"],
              ["family", `Family (${family.length})`],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={`shrink-0 rounded-full px-4 py-1.5 font-[var(--font-poppins)] text-[12px] font-semibold transition-all ${
                tab === k
                  ? "bg-gradient-to-r from-[#ff9800] to-[#ea5c26] text-white"
                  : "border border-[#e2e2e2] bg-white text-[#1a2b3c]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "bookings" && (
          <div className="mt-5 space-y-3.5">
            {bookings.length === 0 ? (
              <div className="rounded-2xl border border-[#f2eee8] bg-white p-10 text-center text-sm text-[#515969] shadow-card-raised">
                You haven&apos;t booked any pujas yet.
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-[#f2eee8] bg-white p-5 shadow-card-raised flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <h2 className="font-[var(--font-poppins)] text-base font-semibold text-[#1a2b3c]">
                      {b.pujaTitle}
                    </h2>
                    <p className="text-xs text-[#515969]">{b.templeName}</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#515969]">
                      <Calendar className="h-3.5 w-3.5 text-[#ea5c26]" />
                      {b.bookingDate} · Sankalpa: {b.sankalpaName || "Devotee"}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="rounded-full bg-[#fdf4e7] px-3 py-1 font-[var(--font-poppins)] text-[11px] font-semibold text-[#c2410c]">
                      {b.status}
                    </span>
                    <p className="mt-2 font-[var(--font-poppins)] text-sm font-bold text-[#1a2b3c]">
                      ₹{b.amountRupees.toLocaleString("en-IN")}
                    </p>
                    {b.confirmationRef && (
                      <p className="text-[11px] text-[#515969]">
                        Ref: {b.confirmationRef}
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "orders" && (
          <div className="mt-5 space-y-6">
            <div>
              <h2 className="font-[var(--font-poppins)] text-sm font-semibold uppercase tracking-wider text-[#c2410c]">
                Chadhava Offerings ({chadhavaOrders.length})
              </h2>
              {chadhavaOrders.length === 0 ? (
                <div className="mt-2 rounded-2xl border border-[#f2eee8] bg-white p-6 text-sm text-[#515969] shadow-card-raised">
                  No Chadhava offerings placed yet.
                </div>
              ) : (
                <div className="mt-2 space-y-3">
                  {chadhavaOrders.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-2xl border border-[#f2eee8] bg-white p-4 shadow-card-raised flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-[var(--font-poppins)] text-sm font-semibold text-[#1a2b3c]">
                          {c.itemTitle}
                        </p>
                        <p className="text-xs text-[#515969]">
                          {c.offeringDate} · {c.devoteeName}
                          {c.gotra ? ` · ${c.gotra}` : ""}
                        </p>
                        <p className="text-[11px] font-semibold text-[#c2410c] mt-0.5">
                          Ref: {c.orderRef}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="rounded-full bg-[#fdf4e7] px-2.5 py-0.5 font-[var(--font-poppins)] text-[10px] font-semibold text-[#c2410c]">
                          {c.status}
                        </span>
                        <p className="mt-1 font-[var(--font-poppins)] text-sm font-bold text-[#1a2b3c]">
                          ₹{c.amountRupees.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h2 className="font-[var(--font-poppins)] text-sm font-semibold uppercase tracking-wider text-[#c2410c]">
                Siddha Store Orders ({storeOrders.length})
              </h2>
              {storeOrders.length === 0 ? (
                <div className="mt-2 rounded-2xl border border-[#f2eee8] bg-white p-6 text-sm text-[#515969] shadow-card-raised">
                  No Siddha Store orders placed yet.
                </div>
              ) : (
                <div className="mt-2 space-y-3">
                  {storeOrders.map((o) => (
                    <div
                      key={o.id}
                      className="rounded-2xl border border-[#f2eee8] bg-white p-4 shadow-card-raised flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-[var(--font-poppins)] text-sm font-semibold text-[#1a2b3c]">
                          {o.orderRef}
                        </p>
                        <p className="text-xs text-[#515969]">
                          {o.customerName} · {o.items.length} item(s)
                        </p>
                        <p className="text-[11px] text-[#515969] mt-0.5">
                          {o.address}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="rounded-full bg-[#fdf4e7] px-2.5 py-0.5 font-[var(--font-poppins)] text-[10px] font-semibold text-[#c2410c]">
                          {o.status}
                        </span>
                        <p className="mt-1 font-[var(--font-poppins)] text-sm font-bold text-[#1a2b3c]">
                          ₹{o.totalRupees.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "profile" && profile && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-5 rounded-2xl border border-[#f2eee8] bg-white p-6 grid gap-4 sm:grid-cols-2 shadow-card-raised"
          >
            {(
              [
                ["displayName", "Display Name", "text"],
                ["phone", "Phone", "text"],
                ["city", "City", "text"],
                ["gotra", "Gotra", "text"],
                ["nakshatra", "Nakshatra", "text"],
                ["birthDate", "Birth Date", "date"],
                ["birthTime", "Birth Time", "time"],
                ["birthPlace", "Birth Place", "text"],
              ] as const
            ).map(([key, label, type]) => (
              <div key={key}>
                <label className="block font-[var(--font-poppins)] text-xs font-semibold text-[#1a2b3c] mb-1">
                  {label}
                </label>
                <input
                  type={type}
                  value={profile[key] || ""}
                  onChange={(e) =>
                    setProfile((prev) =>
                      prev ? { ...prev, [key]: e.target.value } : prev
                    )
                  }
                  className="w-full rounded-xl border border-[#e2e2e2] bg-white px-3 py-2 text-sm text-[#1a2b3c] focus:border-[#ff9800] focus:outline-none"
                />
              </div>
            ))}
            <div className="sm:col-span-2 flex items-center gap-4 pt-2">
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] px-7 py-2.5 font-[var(--font-poppins)] text-sm font-semibold text-white"
              >
                Save Profile
              </button>
              {saveMsg && <span className="text-xs text-emerald-700">{saveMsg}</span>}
            </div>
          </form>
        )}

        {tab === "family" && (
          <div className="mt-5 space-y-5">
            <form
              onSubmit={handleAddFamily}
              className="rounded-2xl border border-[#f2eee8] bg-white p-5 grid gap-3 sm:grid-cols-4 shadow-card-raised"
            >
              <input
                type="text"
                placeholder="Member name"
                value={famName}
                onChange={(e) => setFamName(e.target.value)}
                required
                className="rounded-xl border border-[#e2e2e2] bg-white px-3 py-2 text-sm focus:border-[#ff9800] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Relation"
                value={famRel}
                onChange={(e) => setFamRel(e.target.value)}
                className="rounded-xl border border-[#e2e2e2] bg-white px-3 py-2 text-sm focus:border-[#ff9800] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Gotra (optional)"
                value={famGotra}
                onChange={(e) => setFamGotra(e.target.value)}
                className="rounded-xl border border-[#e2e2e2] bg-white px-3 py-2 text-sm focus:border-[#ff9800] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#ff9800] to-[#ff5757] px-4 py-2 font-[var(--font-poppins)] text-xs font-semibold text-white"
              >
                <Plus className="h-4 w-4" /> Add Member
              </button>
            </form>

            <div className="grid gap-4 sm:grid-cols-2">
              {family.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-[#f2eee8] bg-white p-4 flex items-center gap-3 shadow-card-raised"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdf4e7] text-[#ea5c26]">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-[var(--font-poppins)] font-semibold text-sm text-[#1a2b3c]">
                      {m.name}
                    </p>
                    <p className="text-xs text-[#515969]">
                      {m.relation} {m.gotra ? `· ${m.gotra}` : ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
