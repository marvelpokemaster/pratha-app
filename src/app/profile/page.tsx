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
  const { user, loading, signIn, signInWithGoogle, signUp, signOut, resetPassword } = useAuth();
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
      <div className="page-x py-16 text-center text-sm text-[#795b54]">
        Restoring your session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-gradient-to-br from-[#4f0d18]/90 via-[#380912]/80 to-transparent border-b border-[#e8b84f]/15 px-4 py-12 flex items-start justify-center">
        <div className="w-full max-w-md rounded-3xl border border-[#e7c7a1] bg-white p-7 shadow-card-raised">
          <div className="text-center">
            <img
              src="/logo.png"
              alt="Pratha"
              className="mx-auto h-14 w-14 rounded-2xl bg-[#26070d] p-2 object-contain"
            />
            <h1 className="mt-4 font-[var(--font-poppins)] text-2xl font-bold text-[#4a171b]">
              {mode === "signin"
                ? "Welcome to Pratha"
                : mode === "signup"
                  ? "Create Account"
                  : "Reset Password"}
            </h1>
            <p className="mt-1 font-[var(--font-quicksand)] text-xs font-medium text-[#795b54]">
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
                className="w-full rounded-xl border border-[#e7c7a1] bg-white px-4 py-2.5 text-sm text-[#4a171b] focus:border-[#b77a28] focus:outline-none"
              />
            )}
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-[#e7c7a1] bg-white px-4 py-2.5 text-sm text-[#4a171b] focus:border-[#b77a28] focus:outline-none"
            />
            {mode !== "reset" && (
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-[#e7c7a1] bg-white px-4 py-2.5 text-sm text-[#4a171b] focus:border-[#b77a28] focus:outline-none"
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
              className="w-full rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] py-3 font-[var(--font-poppins)] text-sm font-semibold text-[#26070d]"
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

          <div className="my-4 flex items-center gap-3 text-xs text-[#795b54]">
            <span className="h-px flex-1 bg-[#e7c7a1]" />
            <span>or</span>
            <span className="h-px flex-1 bg-[#e7c7a1]" />
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              setAuthErr("");
              setBusy(true);
              try {
                await signInWithGoogle();
              } catch (err) {
                setAuthErr(err instanceof Error ? err.message : "Google sign-in failed.");
                setBusy(false);
              }
            }}
            className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#e7c7a1] bg-white py-2.5 font-[var(--font-poppins)] text-sm font-semibold text-[#4a171b] shadow-2xs hover:border-[#b77a28] hover:bg-[#fff4df] transition-colors disabled:opacity-60"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.82-.07-1.64-.21-2.44H12v4.62h6.45c-.28 1.5-1.12 2.77-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.8z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.07 7.93-2.93l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11A12 12 0 0 0 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.27 14.26A7.2 7.2 0 0 1 4.9 12c0-.78.13-1.54.37-2.26V6.63H1.27A12 12 0 0 0 0 12c0 1.93.46 3.76 1.27 5.37l4-3.11z"
              />
              <path
                fill="#EA4335"
                d="M12 4.78c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.63l4 3.11C6.22 6.89 8.87 4.78 12 4.78z"
              />
            </svg>
            Continue with Google
          </button>

          <div className="mt-5 flex justify-center gap-4 font-[var(--font-poppins)] text-xs font-medium text-[#641923]">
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
    <div className="min-h-screen bg-transparent pb-12">
      <div className="page-x pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#4a1017] to-[#26070d] p-6 text-white shadow-md">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#641923]">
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
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-[var(--font-poppins)] text-xs font-semibold text-[#641923]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>

        <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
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
              className={`shrink-0 rounded-full px-4 py-1.5 font-[var(--font-poppins)] text-[12px] font-semibold transition-all ${
                tab === k
                  ? "bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] text-[#26070d]"
                  : "border border-[#e7c7a1] bg-white text-[#4a171b]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "bookings" && (
          <div className="mt-5 space-y-3.5">
            {bookings.length === 0 ? (
              <div className="rounded-2xl border border-[#e7c7a1] bg-white p-10 text-center text-sm text-[#795b54] shadow-card-raised">
                You haven&apos;t booked any pujas yet.
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-[#e7c7a1] bg-white p-5 shadow-card-raised flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <h2 className="font-[var(--font-poppins)] text-base font-semibold text-[#4a171b]">
                      {b.pujaTitle}
                    </h2>
                    <p className="text-xs text-[#795b54]">{b.templeName}</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#795b54]">
                      <Calendar className="h-3.5 w-3.5 text-[#641923]" />
                      {b.bookingDate} · Sankalpa: {b.sankalpaName || "Devotee"}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="rounded-full bg-[#fff4df] px-3 py-1 font-[var(--font-poppins)] text-[11px] font-semibold text-[#641923]">
                      {b.status}
                    </span>
                    <p className="mt-2 font-[var(--font-poppins)] text-sm font-bold text-[#4a171b]">
                      ₹{b.amountRupees.toLocaleString("en-IN")}
                    </p>
                    {b.confirmationRef && (
                      <p className="text-[11px] text-[#795b54]">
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
            className="mt-5 rounded-2xl border border-[#e7c7a1] bg-white p-6 grid gap-4 sm:grid-cols-2 shadow-card-raised"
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
                <label className="block font-[var(--font-poppins)] text-xs font-semibold text-[#4a171b] mb-1">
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
                  className="w-full rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm text-[#4a171b] focus:border-[#b77a28] focus:outline-none"
                />
              </div>
            ))}
            <div className="sm:col-span-2 flex items-center gap-4 pt-2">
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-7 py-2.5 font-[var(--font-poppins)] text-sm font-semibold text-[#26070d]"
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
              className="rounded-2xl border border-[#e7c7a1] bg-white p-5 grid gap-3 sm:grid-cols-4 shadow-card-raised"
            >
              <input
                type="text"
                placeholder="Member name"
                value={famName}
                onChange={(e) => setFamName(e.target.value)}
                required
                className="rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm focus:border-[#b77a28] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Relation"
                value={famRel}
                onChange={(e) => setFamRel(e.target.value)}
                className="rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm focus:border-[#b77a28] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Gotra (optional)"
                value={famGotra}
                onChange={(e) => setFamGotra(e.target.value)}
                className="rounded-xl border border-[#e7c7a1] bg-white px-3 py-2 text-sm focus:border-[#b77a28] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#f6cf6b] to-[#e0a838] px-4 py-2 font-[var(--font-poppins)] text-xs font-semibold text-[#26070d]"
              >
                <Plus className="h-4 w-4" /> Add Member
              </button>
            </form>

            <div className="grid gap-4 sm:grid-cols-2">
              {family.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-[#e7c7a1] bg-white p-4 flex items-center gap-3 shadow-card-raised"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff4df] text-[#641923]">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-[var(--font-poppins)] font-semibold text-sm text-[#4a171b]">
                      {m.name}
                    </p>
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
    </div>
  );
}
