import Link from "next/link";

export const metadata = {
  title: "BitLinks — Modern URL Shortener",
  description: "Shorten any URL instantly — no login, no tracking, always free.",
};

const stats = [
  { value: "10M+", label: "Links Created" },
  { value: "99.9%", label: "Uptime" },
  { value: "0", label: "Data Sold" },
  { value: "∞", label: "Free Forever" },
];

const features = [
  {
    icon: "⚡",
    title: "Instant Shortening",
    desc: "Generate short links in milliseconds. No friction, no waiting.",
    color: "from-yellow-500/20 to-orange-500/10",
    border: "border-yellow-500/20",
  },
  {
    icon: "🔒",
    title: "Zero Tracking",
    desc: "We don't track you, your users, or sell any data. Privacy by design.",
    color: "from-green-500/20 to-emerald-500/10",
    border: "border-green-500/20",
  },
  {
    icon: "🌐",
    title: "Always Free",
    desc: "No plans, no limits, no credit card. BitLinks is free for everyone.",
    color: "from-blue-500/20 to-cyan-500/10",
    border: "border-blue-500/20",
  },
  {
    icon: "🛡️",
    title: "Reliable & Fast",
    desc: "Powered by modern infrastructure with 99.9% uptime guarantee.",
    color: "from-purple-500/20 to-violet-500/10",
    border: "border-purple-500/20",
  },
];

export default function Home() {
  return (
    <main className="pt-16 overflow-hidden">
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-6">
        {/* decorative orbs */}
        <div className="orb w-96 h-96 bg-violet-600/20 top-1/4 -left-48" style={{ animationDelay: "0s" }} />
        <div className="orb w-80 h-80 bg-purple-500/15 bottom-1/4 -right-40" style={{ animationDelay: "3s" }} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8">
          {/* badge */}
          <div className="fade-up badge">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            No login · No tracking · Always free
          </div>

          {/* headline */}
          <h1 className="fade-up-delay-1 text-5xl md:text-7xl font-black tracking-tight leading-[1.05]">
            <span className="text-white">Shorten your URLs</span>
            <br />
            <span className="gradient-text">like a pro.</span>
          </h1>

          {/* sub */}
          <p className="fade-up-delay-2 text-lg md:text-xl text-white/50 max-w-xl leading-relaxed">
            The cleanest, fastest, most privacy-friendly URL shortener on the internet.
            Paste a long link. Get a short one. Done.
          </p>

          {/* CTAs */}
          <div className="fade-up-delay-3 flex flex-col sm:flex-row gap-4 items-center">
            <Link href="/shorten">
              <button className="btn-glow px-8 py-3.5 rounded-2xl text-base font-bold tracking-wide">
                <span className="flex items-center gap-2">
                  Shorten a Link
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                  </svg>
                </span>
              </button>
            </Link>
            <Link href="/about">
              <button className="btn-outline px-8 py-3.5 rounded-2xl text-base">
                Learn More
              </button>
            </Link>
          </div>

          {/* Stats row */}
          <div className="fade-up-delay-4 w-full grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {stats.map((s) => (
              <div key={s.label} className="glass glass-hover rounded-2xl p-5 text-center">
                <div className="text-3xl font-black gradient-text">{s.value}</div>
                <div className="text-xs text-white/40 mt-1 font-medium tracking-wide uppercase">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 text-xs">
          <span>Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── Features ── */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge mb-6">Why BitLinks</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Built for simplicity.{" "}
              <span className="gradient-text">Obsessed with privacy.</span>
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Everything you need. Nothing you don't.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className={`glass glass-hover rounded-3xl p-8 border ${f.border} bg-gradient-to-br ${f.color}`}
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
                <p className="text-white/50 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center glass rounded-3xl p-14 border border-violet-500/20 relative overflow-hidden">
          <div className="orb w-64 h-64 bg-violet-600/20 -top-20 -left-20" />
          <div className="orb w-48 h-48 bg-purple-500/15 -bottom-16 -right-16" />
          <div className="relative z-10">
            <h2 className="text-4xl font-black text-white mb-4">
              Ready to start shortening?
            </h2>
            <p className="text-white/40 mb-8 text-lg">
              It takes less than 5 seconds. No sign-up required.
            </p>
            <Link href="/shorten">
              <button className="btn-glow px-10 py-4 rounded-2xl text-lg font-bold">
                <span>Get Started — It's Free</span>
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
