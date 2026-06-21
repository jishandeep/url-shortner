import Link from "next/link";

export const metadata = {
  title: "About — BitLinks",
  description: "Learn about BitLinks — the simplest, most privacy-friendly URL shortener.",
};

const features = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    desc: "Shorten any URL in under a second with instant redirect speeds worldwide.",
    color: "from-yellow-500/15 to-orange-500/5",
    border: "border-yellow-500/20",
    glow: "shadow-yellow-500/10",
  },
  {
    icon: "🔒",
    title: "Privacy First",
    desc: "No login required. We don't track you or sell your data. Ever.",
    color: "from-green-500/15 to-emerald-500/5",
    border: "border-green-500/20",
    glow: "shadow-green-500/10",
  },
  {
    icon: "🌐",
    title: "Always Free",
    desc: "BitLinks is 100% free to use for everyone, with zero hidden costs.",
    color: "from-blue-500/15 to-cyan-500/5",
    border: "border-blue-500/20",
    glow: "shadow-blue-500/10",
  },
  {
    icon: "✨",
    title: "Clean & Simple",
    desc: "No bloat, no ads, no distractions. Just paste your URL and go.",
    color: "from-violet-500/15 to-purple-500/5",
    border: "border-violet-500/20",
    glow: "shadow-violet-500/10",
  },
];

const timeline = [
  { year: "2023", event: "BitLinks was born out of frustration with tracking-heavy URL shorteners." },
  { year: "2024", event: "Reached 1 million links created with zero data sold." },
  { year: "2025", event: "Rebuilt with modern infrastructure for global performance." },
  { year: "Now", event: "Helping millions shorten links freely and privately." },
];

export default function About() {
  return (
    <main className="pt-24 min-h-screen px-6 pb-24 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        {/* ── Hero ── */}
        <div className="relative text-center mb-20">
          <div className="orb w-80 h-80 bg-violet-600/15 -top-20 left-1/2 -translate-x-1/2" />
          <div className="relative z-10 flex flex-col items-center gap-5">
            <div className="badge">Our Story</div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-tight">
              About <span className="gradient-text">BitLinks</span>
            </h1>
            <p className="text-white/40 text-xl max-w-2xl leading-relaxed">
              We built the URL shortener we always wanted — fast, private, and completely free.
              No excuses. No exceptions.
            </p>
          </div>
        </div>

        {/* ── Mission ── */}
        <div className="glass rounded-3xl p-10 border border-violet-500/20 mb-10 relative overflow-hidden">
          <div className="orb w-64 h-64 bg-violet-600/10 -top-16 -right-16" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-xl">
                🎯
              </div>
              <h2 className="text-2xl font-bold text-white">Our Mission</h2>
            </div>
            <p className="text-white/50 leading-relaxed text-lg">
              Most URL shorteners are data-hungry businesses in disguise. They track your clicks,
              profile your users, and monetize your data. We think that&apos;s wrong.
              BitLinks exists to prove that a great product doesn&apos;t need to compromise on privacy.
            </p>
          </div>
        </div>

        {/* ── Feature cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {features.map((f) => (
            <div
              key={f.title}
              className={`glass glass-hover rounded-2xl p-7 border ${f.border} bg-gradient-to-br ${f.color} shadow-xl ${f.glow}`}
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* ── Timeline ── */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            Our <span className="gradient-text">Journey</span>
          </h2>
          <div className="relative pl-8">
            <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-purple-500/20 to-transparent" />
            <div className="flex flex-col gap-8">
              {timeline.map((item, i) => (
                <div key={item.year} className="relative flex gap-5 items-start">
                  <div className="absolute -left-8 w-6 h-6 rounded-full bg-violet-600/30 border border-violet-500/50 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-violet-400" />
                  </div>
                  <div className="glass rounded-2xl p-5 border border-white/5 flex-1 glass-hover">
                    <span className="badge text-[10px] mb-2">{item.year}</span>
                    <p className="text-white/60 text-sm leading-relaxed mt-2">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="text-center glass rounded-3xl p-12 border border-violet-500/20 relative overflow-hidden">
          <div className="orb w-48 h-48 bg-purple-600/15 -top-12 -left-12" />
          <div className="orb w-48 h-48 bg-violet-600/15 -bottom-12 -right-12" />
          <div className="relative z-10">
            <h2 className="text-3xl font-black text-white mb-3">
              Ready to shorten your first link?
            </h2>
            <p className="text-white/40 mb-7">Takes less than 5 seconds. No account needed.</p>
            <Link href="/shorten">
              <button className="btn-glow px-10 py-4 rounded-2xl text-base font-bold">
                <span>Start Shortening — Free</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
