"use client";

import { useState } from "react";
import Link from "next/link";

export default function Shorten() {
  const [url, setUrl] = useState("");
  const [shorturl, setShorturl] = useState("");
  const [generated, setGenerated] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!url || !shorturl) {
      setError("Please fill in both fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");
      const raw = JSON.stringify({ url, shorturl });
      const requestOptions = { method: "POST", headers: myHeaders, body: raw, redirect: "follow" };
      const response = await fetch("/api/generate", requestOptions);
      const result = await response.json();
      if (result.success) {
        setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`);
        setUrl("");
        setShorturl("");
      } else {
        setError(result.message || "Failed to generate short URL.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="pt-24 min-h-screen flex items-start justify-center px-6 pb-20">
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="badge mb-4">URL Shortener</div>
          <h1 className="text-4xl font-black text-white mb-3">
            Shorten your <span className="gradient-text">link</span>
          </h1>
          <p className="text-white/40">Paste any long URL and get a clean, shareable short link instantly.</p>
        </div>

        {/* Card */}
        <div className="glass rounded-3xl p-8 border border-white/8">
          <div className="flex flex-col gap-4">
            {/* URL input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase tracking-widest">
                Original URL
              </label>
              <input
                type="text"
                value={url}
                className="input-dark w-full px-4 py-3.5 rounded-xl text-sm"
                placeholder="https://your-very-long-url.com/path?query=example"
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>

            {/* Short URL input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase tracking-widest">
                Custom Short Code
              </label>
              <div className="flex items-center gap-0 rounded-xl overflow-hidden border border-white/8 focus-within:border-violet-500 focus-within:shadow-[0_0_0_3px_rgba(124,58,237,0.18)] transition-all">
                <span className="bg-white/5 text-white/30 px-3 py-3.5 text-sm border-r border-white/8 whitespace-nowrap select-none">
                  bitlinks.dev/
                </span>
                <input
                  type="text"
                  value={shorturl}
                  className="bg-transparent flex-1 px-3 py-3.5 text-sm text-white placeholder-white/20 focus:outline-none"
                  placeholder="my-custom-link"
                  onChange={(e) => setShorturl(e.target.value)}
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="text-red-400 text-sm flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5">
                <span>⚠️</span> {error}
              </div>
            )}

            {/* Generate button */}
            <button
              onClick={generate}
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
                    Generating…
                  </>
                ) : (
                  <>
                    Generate Short Link
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                    </svg>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Generated link result */}
          {generated && (
            <div className="mt-6 p-5 rounded-2xl bg-green-500/5 border border-green-500/20">
              <p className="text-xs font-semibold text-green-400/70 uppercase tracking-widest mb-2">
                ✓ Your short link is ready
              </p>
              <div className="flex items-center gap-3">
                <Link
                  href={generated}
                  target="_blank"
                  className="flex-1 text-green-300 font-mono text-sm truncate hover:text-white transition-colors"
                >
                  {generated}
                </Link>
                <button
                  onClick={copyToClipboard}
                  className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                    copied
                      ? "bg-green-500 text-white success-pulse"
                      : "btn-outline text-xs"
                  }`}
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          {["No login needed", "Instant redirect", "Share anywhere"].map((tip) => (
            <div key={tip} className="glass rounded-xl py-3 px-2 text-xs text-white/30 font-medium border border-white/5">
              {tip}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}