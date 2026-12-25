"use client";

import { useEffect, useState } from "react";
import { Calendar, LogOut, Plus, User, Users } from "lucide-react";
import { useAuth } from "@/components/pratha/AuthContext";
import {
  addFamilyMember,
  getFamilyMembers,
  getMyBookings,
  getMyProfile,
  updateMyProfile,
  type FamilyMember,
  type PujaBooking,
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

  const [tab, setTab] = useState<"bookings" | "profile" | "family">("bookings");
  const [bookings, setBookings] = useState<PujaBooking[]>([]);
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
      getMyProfile(),
      getFamilyMembers(),
    ]).then(([b, p, f]) => {
      if (b.status === "fulfilled") setBookings(b.value);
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
      setSaveMsg("Profile saved to Supabase.");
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
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-[#795b54]">
        Restoring your sacred session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <div className="rounded-3xl border border-[#e7c7a1] bg-[#fffaf1] p-7 shadow-lg">
          <div className="text-center">
            <img
              src="/logo.png"
              alt="Pratha"
              className="mx-auto h-14 w-14 rounded-2xl bg-[#26070d] p-2 object-contain"
            />
            <h1 className="mt-4 font-[var(--font-inria)] text-2xl font-bold text-[#4a171b]">
              {mode === "signin"
                ? "Sign In to Pratha"
                : mode === "signup"
                  ? "Create Devotee Account"
                  : "Reset Password"}
            </h1>
            <p className="mt-1 text-xs text-[#795b54]">
              Powered by Supabase Auth
            </p>
          </div>

          <form onSubmit={handleAuth} className="mt-6 space-y-4">
            {mode === "signup" && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-[#e7c7a1] bg-white px-4 py-2.5 text-sm text-[#4a171b]"
              />
            )}
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-[#e7c7a1] bg-white px-4 py-2.5 text-sm text-[#4a171b]"
            />
            {mode !== "reset" && (
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-[#e7c7a1] bg-white px-4 py-2.5 text-sm text-[#4a171b]"
              />
            )}
            {authErr && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                {authErr}
              </p>
            )}
            {authMsg && (
              <p className="rounded-xl bg-[#EBF3EE] border border-[#2D5A43]/20 px-3 py-2 text-xs text-[#2D5A43]">
                {authMsg}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-gradient-to-r from-[#641923] to-[#4a1017] py-3 text-sm font-semibold text-[#fff4df]"
            >
              {busy
                ? "Please wait..."
                : mode === "signin"
                  ? "Sign In"
                  : mode === "signup"
                    ? "Create Account"
                    : "Send Reset Link"}
            </button>
          </form>

          <div className="mt-5 flex justify-center gap-4 text-xs text-[#641923]">
            {mode !== "signin" && (
              <button type="button" onClick={() => setMode("signin")} className="underline">
                Sign In
              </button>
            )}
            {mode !== "signup" && (
              <button type="button" onClick={() => setMode("signup")} className="underline">
                Create Account
              </button>
            )}
            {mode !== "reset" && (
              <button type="button" onClick={() => setMode("reset")} className="underline">
                Forgot Password?
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#26070d] via-[#4a1017] to-[#641923] p-6 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e8b84f] text-[#26070d]">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-[var(--font-inria)] text-2xl font-bold">
              {profile?.displayName || user.email}
            </h1>
            <p className="text-xs text-[#f8e8cf]">{user.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => signOut()}
          className="inline-flex items-center gap-2 rounded-full border border-[#e8b84f]/50 px-4 py-2 text-xs font-semibold text-[#fff4df] hover:bg-white/10"
        >
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            ["bookings", `My Bookings (${bookings.length})`],
            ["profile", "Profile & Janma"],
            ["family", `Family (${family.length})`],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`rounded-full px-5 py-2 text-xs font-semibold ${
              tab === k
                ? "bg-[#641923] text-[#fff4df]"
                : "border border-[#e7c7a1] bg-[#fffaf1] text-[#4a171b]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "bookings" && (
        <div className="mt-6 space-y-4">
          {bookings.length === 0 ? (
            <div className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-10 text-center text-sm text-[#795b54]">
              You haven&apos;t booked any pujas yet.
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b.id}
                className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-5 shadow-xs flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <h2 className="font-[var(--font-inria)] text-lg font-bold text-[#4a171b]">
                    {b.pujaTitle}
                  </h2>
                  <p className="text-xs text-[#795b54]">{b.templeName}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#947871]">
                    <Calendar className="h-3.5 w-3.5 text-[#b77a28]" />
                    {b.bookingDate} · Sankalpa: {b.sankalpaName || "Devotee"}
                  </p>
                </div>
                <div className="text-right">
                  <span className="rounded-full bg-[#f8e8cf] px-3 py-1 text-[11px] font-semibold text-[#641923]">
                    {b.status}
                  </span>
                  <p className="mt-2 text-sm font-bold text-[#4a171b]">
                    ₹{b.amountRupees.toLocaleString("en-IN")}
                  </p>
                  {b.confirmationRef && (
                    <p className="text-[11px] text-[#947871]">
                      Ref: {b.confirmationRef}
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "profile" && profile && (
        <form
          onSubmit={handleSaveProfile}
          className="mt-6 rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-6 grid gap-4 sm:grid-cols-2"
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
              <label className="block text-xs font-semibold text-[#4a171b] mb-1">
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
                className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b]"
              />
            </div>
          ))}
          <div className="sm:col-span-2 flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="rounded-full bg-[#641923] px-6 py-2.5 text-sm font-semibold text-[#fff4df]"
            >
              Save Profile
            </button>
            {saveMsg && <span className="text-xs text-[#2D5A43]">{saveMsg}</span>}
          </div>
        </form>
      )}

      {tab === "family" && (
        <div className="mt-6 space-y-6">
          <form
            onSubmit={handleAddFamily}
            className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-5 grid gap-3 sm:grid-cols-4"
          >
            <input
              type="text"
              placeholder="Member name"
              value={famName}
              onChange={(e) => setFamName(e.target.value)}
              required
              className="rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Relation"
              value={famRel}
              onChange={(e) => setFamRel(e.target.value)}
              className="rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Gotra (optional)"
              value={famGotra}
              onChange={(e) => setFamGotra(e.target.value)}
              className="rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-full bg-[#641923] px-4 py-2 text-xs font-semibold text-[#fff4df]"
            >
              <Plus className="h-4 w-4" /> Add Member
            </button>
          </form>

          <div className="grid gap-4 sm:grid-cols-2">
            {family.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-[#e7c7a1] bg-[#fffaf1] p-4 flex items-center gap-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f8e8cf] text-[#641923]">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-sm text-[#4a171b]">{m.name}</p>
                  <p className="text-xs text-[#795b54]">
                    {m.relation} {m.gotra ? `· ${m.gotra}` : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
