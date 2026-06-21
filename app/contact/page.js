"use client";

import { useState } from "react";

const contactItems = [
  {
    icon: "📧",
    label: "Email",
    value: "support@bitlinks.dev",
    sub: "We reply within 24 hours",
    color: "from-blue-500/15 to-cyan-500/5",
    border: "border-blue-500/20",
  },
  {
    icon: "🐦",
    label: "Twitter / X",
    value: "@bitlinks",
    sub: "Follow for updates",
    color: "from-sky-500/15 to-blue-500/5",
    border: "border-sky-500/20",
  },
  {
    icon: "💻",
    label: "GitHub",
    value: "github.com/CodeWithHarry",
    sub: "Open source & contributions welcome",
    color: "from-violet-500/15 to-purple-500/5",
    border: "border-violet-500/20",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <main className="pt-24 min-h-screen px-6 pb-24 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        {/* ── Header ── */}
        <div className="relative text-center mb-16">
          <div className="orb w-72 h-72 bg-violet-600/15 -top-16 left-1/2 -translate-x-1/2" />
          <div className="relative z-10 flex flex-col items-center gap-5">
            <div className="badge">Get in Touch</div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-tight">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-white/40 text-xl max-w-xl leading-relaxed">
              Have a question, idea, or just want to say hi? We&apos;d love to hear from you.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* ── Contact info ── */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contactItems.map((item) => (
              <div
                key={item.label}
                className={`glass glass-hover rounded-2xl p-6 border ${item.border} bg-gradient-to-br ${item.color}`}
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-1">{item.label}</p>
                <p className="text-white font-semibold text-sm mb-0.5">{item.value}</p>
                <p className="text-white/30 text-xs">{item.sub}</p>
              </div>
            ))}

            {/* Response time card */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-semibold">Usually responds in &lt; 24h</span>
              </div>
              <p className="text-white/30 text-xs leading-relaxed">
                Our small team reads every message. We promise to get back to you as soon as we can.
              </p>
            </div>
          </div>

          {/* ── Form ── */}
          <div className="lg:col-span-3">
            <div className="glass rounded-3xl p-8 border border-white/8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 gap-5 text-center">
                  <div className="w-20 h-20 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center text-4xl">
                    ✅
                  </div>
                  <h2 className="text-2xl font-bold text-white">Message Sent!</h2>
                  <p className="text-white/40 max-w-xs">
                    Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="btn-outline mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-white/40 uppercase tracking-widest">
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-white/40 uppercase tracking-widest">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-white/40 uppercase tracking-widest">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-white/40 uppercase tracking-widest">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Tell us more…"
                      className="input-dark w-full px-4 py-3 rounded-xl text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-glow w-full py-3.5 rounded-xl text-base font-bold mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span className="flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        "Send Message →"
                      )}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
