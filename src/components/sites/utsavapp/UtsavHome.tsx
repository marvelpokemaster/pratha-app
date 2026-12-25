import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Landmark,
  MapPin,
  Smartphone,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Navbar } from "./Navbar";
import { BottomNav } from "./BottomNav";
import {
  DHARMIK_YATRA,
  HERO_BANNER,
  HOW_IT_WORKS,
  PANCHANG_CITIES,
  POPULAR_PUJAS,
  PUJAS,
  TESTIMONIALS,
  TRENDING_BLOGS,
  type YatraItem,
} from "./data";

function YatraIcon({ icon }: { icon: YatraItem["icon"] }) {
  switch (icon) {
    case "calendar":
      return <Calendar className="h-6 w-6 text-[#d9480f]" />;
    case "flame":
      return <Flame className="h-6 w-6 text-[#d9480f]" />;
    case "book":
      return <BookOpen className="h-6 w-6 text-[#d9480f]" />;
    case "sparkles":
      return <Sparkles className="h-6 w-6 text-[#d9480f]" />;
    case "landmark":
      return <Landmark className="h-6 w-6 text-[#d9480f]" />;
  }
}

export function UtsavHome() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#fffaf5] text-[#1f1a17] pb-16 md:pb-0">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#3b1508] via-[#5c1e0a] to-[#8a2e0b] text-white">
          <div className="absolute inset-0 opacity-25">
            <img
              src={HERO_BANNER}
              alt="Sacred temple puja banner"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#2b0f05]/95 via-[#3b1508]/80 to-[#3b1508]/40" />

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#ffd8a8] backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Join 10 Lakh+ Devotees Across India
                </div>

                <h1 className="font-[var(--font-inria)] text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  Trusted Online Puja App &amp; Prasad Delivery
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#f8e6d8] sm:text-lg">
                  Offer Pujas, Watch Darshan Videos &amp; receive Holy Prasad at
                  your home from the most auspicious temples across India.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="https://utsavapp.in/puja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff7a18] to-[#e03e00] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-950/30 hover:brightness-110 transition-all"
                  >
                    Participate in Puja
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.applex.utsav&utm_source=utsav_web"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
                  >
                    <Smartphone className="h-4 w-4" />
                    Download App
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-[#f3d9c6]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#ff922b]" />
                    Verified Pandits
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#ff922b]" />
                    Puja Video on WhatsApp
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#ff922b]" />
                    Prasad Home Delivery
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl backdrop-blur-sm">
                  <img
                    src={HERO_BANNER}
                    alt="Book Hindu pujas online at India's holiest temples"
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Pujas Section */}
        <section id="pujas" className="scroll-mt-16 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#d9480f]">
                Sacred Offerings
              </span>
              <h2 className="mt-1 font-[var(--font-inria)] text-3xl font-bold text-[#2b1810] sm:text-4xl">
                Participate in Puja
              </h2>
              <p className="mt-2 text-sm text-[#6b5344] sm:text-base">
                Offer your Puja to get Blessings &amp; Prasad delivered home.
              </p>
            </div>
            <a
              href="https://utsavapp.in/puja"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#d9480f] hover:underline"
            >
              View All Pujas
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PUJAS.map((puja) => (
              <a
                key={puja.id}
                href={puja.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#f0dfd0] bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f4e7da]">
                  <img
                    src={puja.image}
                    alt={puja.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {puja.isLive && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-red-600/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                      Special
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="line-clamp-2 text-xs font-medium text-[#d9480f]">
                    {puja.isLive ? "🔴 " : ""}
                    {puja.tag}
                  </p>
                  <h3 className="mt-2 line-clamp-2 font-[var(--font-inria)] text-lg font-bold leading-snug text-[#2b1810] group-hover:text-[#d9480f] transition-colors">
                    {puja.title}
                  </h3>

                  <div className="mt-4 space-y-1.5 text-xs text-[#6b5344]">
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c2410c]" />
                      <span>{puja.temple}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c2410c]" />
                      <span>{puja.date}</span>
                    </div>
                  </div>

                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#f5e9de]">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5c3d2e]">
                      <Users className="h-3.5 w-3.5 text-[#d9480f]" />
                      {puja.devotees}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#fff1e6] px-3.5 py-1.5 text-xs font-semibold text-[#d9480f] group-hover:bg-[#d9480f] group-hover:text-white transition-colors">
                      Book Puja
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://utsavapp.in/puja"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#d9480f] bg-white px-7 py-3 text-sm font-semibold text-[#d9480f] hover:bg-[#d9480f] hover:text-white transition-colors"
            >
              View All Pujas
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="border-y border-[#f0dfd0] bg-[#fff4ea] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#d9480f]">
                Simple Process
              </span>
              <h2 className="mt-1 font-[var(--font-inria)] text-3xl font-bold text-[#2b1810] sm:text-4xl">
                How Utsav Puja Works
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#f0dfd0] bg-white p-6 shadow-xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ff6a00] to-[#e03e00] text-sm font-bold text-white shadow-sm">
                    {item.step}
                  </div>
                  <h3 className="mt-4 font-[var(--font-inria)] text-lg font-bold text-[#2b1810]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6b5344]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dharmik Yatra Section */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-[var(--font-inria)] text-3xl font-bold text-[#2b1810] sm:text-4xl">
              A guide through your Dharmik Yatra
            </h2>
            <p className="mt-3 text-sm text-[#6b5344] sm:text-base">
              Discover rituals, festivals, and traditions for your spiritual
              journey.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {DHARMIK_YATRA.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-[#f0dfd0] bg-white p-5 shadow-xs transition-all hover:border-[#f4b07f] hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff1e6]">
                  <YatraIcon icon={item.icon} />
                </div>
                <h3 className="mt-4 font-[var(--font-inria)] text-lg font-bold text-[#2b1810] group-hover:text-[#d9480f] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6b5344]">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="border-y border-[#f0dfd0] bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-[var(--font-inria)] text-3xl font-bold text-[#2b1810] sm:text-4xl">
                What Devotees say about Utsav?
              </h2>
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#fff4ea] px-4 py-1.5 text-sm font-semibold text-[#c2410c]">
                9/10 Devotees rate Utsav 5{" "}
                <Star className="h-4 w-4 fill-[#f59f00] text-[#f59f00]" />
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="flex flex-col rounded-2xl border border-[#f0dfd0] bg-[#fffaf5] p-6 shadow-xs"
                >
                  <div className="mb-3 flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#f59f00] text-[#f59f00]"
                      />
                    ))}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-[#4a372c]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#f0dfd0] pt-4">
                    <div>
                      <p className="text-sm font-semibold text-[#2b1810]">
                        {t.name}
                      </p>
                      <p className="text-xs text-[#7c6252]">{t.location}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Verified
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Blogs Section */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[var(--font-inria)] text-3xl font-bold text-[#2b1810] sm:text-4xl">
                Trending topics on Utsav
              </h2>
              <p className="mt-2 text-sm text-[#6b5344]">
                Read more about Hindu stories &amp; rituals
              </p>
            </div>
            <a
              href="https://utsavapp.in/gyan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#d9480f] hover:underline"
            >
              Explore Dharmik Gyan
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRENDING_BLOGS.map((blog) => (
              <a
                key={blog.title}
                href={blog.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-2xl border border-[#f0dfd0] bg-white shadow-xs transition-all hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#f4e7da]">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-[#9c6b4e]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {blog.readTime}
                    </span>
                    <span>•</span>
                    <span>{blog.category}</span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 font-[var(--font-inria)] text-base font-bold text-[#2b1810] group-hover:text-[#d9480f] transition-colors">
                    {blog.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Panchang Cities & Popular Pujas SEO Strip */}
        <section className="border-t border-[#f0dfd0] bg-[#fff4ea] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b5344]">
                Daily Panchang by City
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {PANCHANG_CITIES.map((city) => (
                  <a
                    key={city}
                    href={`https://utsavapp.in/panchang?city=${encodeURIComponent(
                      city
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#ead4c0] bg-white px-3 py-1 text-xs text-[#4a372c] hover:border-[#d9480f] hover:text-[#d9480f] transition-colors"
                  >
                    {city}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b5344]">
                Popular Pujas &amp; Temples
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR_PUJAS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#ead4c0] bg-white px-3 py-1 text-xs text-[#4a372c] hover:border-[#d9480f] hover:text-[#d9480f] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#24120a] text-[#e9d5c5]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <h3 className="font-[var(--font-inria)] text-lg font-bold text-white">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://utsavapp.in/"
                    className="hover:text-[#ff922b] transition-colors"
                  >
                    Visit Utsav
                  </a>
                </li>
                <li>
                  <a
                    href="https://utsavapp.in/puja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ff922b] transition-colors"
                  >
                    More Pujas
                  </a>
                </li>
                <li>
                  <a
                    href="https://utsavapp.in/siddha-store"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ff922b] transition-colors"
                  >
                    Siddha Store
                  </a>
                </li>
                <li>
                  <a
                    href="https://utsavapp.in/gyan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ff922b] transition-colors"
                  >
                    Read Blogs
                  </a>
                </li>
                <li>
                  <a
                    href="https://utsavapp.in/panchang/kal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ff922b] transition-colors"
                  >
                    Tomorrow&apos;s Panchang
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-[var(--font-inria)] text-lg font-bold text-white">
                Contact Us
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="mailto:support@utsavapp.in"
                    className="hover:text-[#ff922b] transition-colors"
                  >
                    support@utsavapp.in
                  </a>
                </li>
                <li>
                  <a
                    href="https://utsavapp.in/terms-of-use?grievance=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ff922b] transition-colors"
                  >
                    Grievance Redressal
                  </a>
                </li>
                <li>
                  <a
                    href="https://utsavapp.in/about-us"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ff922b] transition-colors"
                  >
                    About Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-[var(--font-inria)] text-lg font-bold text-white">
                Company &amp; Office
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#d9bfa9]">
                Nirvann Applications Pvt. Ltd.
                <br />
                Unit No. 705, Om Tower, 32, Chowringhee Road,
                <br />
                Kolkata, West Bengal - 700071
              </p>
              <p className="mt-2 text-xs text-[#bfa18a]">
                CIN - U72900WB2021PTC249588
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#bfa18a] sm:flex-row">
            <p>© 2024 Nirvann Applications Pvt. Ltd. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://utsavapp.in/terms-of-use"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Terms of Use
              </a>
              <a
                href="https://utsavapp.in/privacy-and-cookie-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="https://utsavapp.in/vendor-terms-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Vendor Terms
              </a>
              <a
                href="https://utsavapp.in/refund-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Refund &amp; Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
      <BottomNav />
    </div>
  );
}
