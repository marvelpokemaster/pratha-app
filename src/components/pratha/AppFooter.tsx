import Link from "next/link";

export function AppFooter() {
  return (
    <footer className="bg-[#26070d] text-[#f8e8cf] mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Pratha"
                className="h-10 w-10 rounded-xl object-contain bg-white/10 p-1"
              />
              <div>
                <p className="font-[var(--font-inria)] text-xl font-bold text-[#e8b84f]">
                  Pratha
                </p>
                <p className="text-xs text-[#e7c7a1]">
                  Sacred Traditions, Modern Devotion
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#e7c7a1]/90">
              Participate in authentic Vedic pujas, offer Bhet &amp; Chadhawa,
              check daily Panchang &amp; Rashifal, and deepen your Dharmik
              knowledge — all powered directly by Pratha.
            </p>
          </div>

          <div>
            <h3 className="font-[var(--font-inria)] text-lg font-bold text-white">
              Explore Pratha
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/puja" className="hover:text-[#e8b84f] transition-colors">
                  Book Puja
                </Link>
              </li>
              <li>
                <Link href="/bhet" className="hover:text-[#e8b84f] transition-colors">
                  Bhet &amp; Chadhawa
                </Link>
              </li>
              <li>
                <Link href="/store" className="hover:text-[#e8b84f] transition-colors">
                  Siddha Store
                </Link>
              </li>
              <li>
                <Link href="/panchang" className="hover:text-[#e8b84f] transition-colors">
                  Daily Panchang &amp; Festivals
                </Link>
              </li>
              <li>
                <Link href="/rashifal" className="hover:text-[#e8b84f] transition-colors">
                  Daily Rashifal
                </Link>
              </li>
              <li>
                <Link href="/gyan" className="hover:text-[#e8b84f] transition-colors">
                  Dharmik Gyan &amp; Temples
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-[var(--font-inria)] text-lg font-bold text-white">
              Devotee Account
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/profile" className="hover:text-[#e8b84f] transition-colors">
                  Sign In / Register
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-[#e8b84f] transition-colors">
                  My Puja Bookings
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-[#e8b84f] transition-colors">
                  Family &amp; Gotra Details
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-[#e7c7a1]/80 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Pratha (Sattva). All rights reserved.</p>
          <p>Backed securely by Supabase Auth &amp; PostgreSQL RLS.</p>
        </div>
      </div>
    </footer>
  );
}
