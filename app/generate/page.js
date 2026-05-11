"use client";
import { useState, useEffect } from "react";

const LS_KEY = "sortlink_history";
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

function isValidUrl(str) {
  try {
    const url = new URL(str);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function loadHistory() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveHistory(list) {
  localStorage.setItem(LS_KEY, JSON.stringify(list));
}

export default function Generate() {
  const [url, setUrl] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    setHistory(loadHistory());
    setHydrated(true);
  }, []);

  // Persist to localStorage whenever history changes (after hydration)
  useEffect(() => {
    if (hydrated) saveHistory(history);
  }, [history, hydrated]);

  const handleShorten = async () => {
    setError("");
    if (!url.trim()) {
      setError("Please enter a URL to shorten.");
      return;
    }
    if (!isValidUrl(url.trim())) {
      setError("Please enter a valid URL starting with http:// or https://");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: url.trim(),
          customSlug: customSlug.trim() || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      const { newLink, existed } = data;
      const newEntry = {
        id: newLink._id,
        original: newLink.url,
        short: `${BASE_URL}/${newLink.customSlug}`,
        clicks: 0,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      };

      setResult({ ...newEntry, existed });

      if (!existed) {
        // Only prepend to history if it's a brand-new link; cap at 10
        setHistory((prev) => [newEntry, ...prev].slice(0, 10));
      }
      setUrl("");
      setCustomSlug("");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, id = "result") => {
    // `text` is already a full URL (e.g. http://localhost:3000/abc123)
    navigator.clipboard.writeText(text);
    if (id === "result") {
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    } else {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1000);
    }
  };

  const handleDelete = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    if (result && result.id === id) setResult(null);
  };

  const handleClearAll = () => {
    setHistory([]);
    setResult(null);
  };

  return (
    <main className="flex min-h-screen flex-col items-center bg-slate-50 overflow-hidden relative">
      {/* Background glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[500px] bg-fuchsia-400/10 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-indigo-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* ── Hero / Input Section ──────────────────────────────── */}
      <section className="w-full max-w-3xl px-4 sm:px-8 pt-14 sm:pt-20 pb-10 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="inline-block mb-5 px-4 py-1.5 rounded-full border border-slate-200 bg-white shadow-sm">
          <span className="text-sm font-semibold bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
            ✂️ URL Shortener
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
          Shorten your link{" "}
          <span className="bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
            instantly
          </span>
        </h1>
        <p className="text-slate-500 text-base sm:text-lg max-w-xl mb-10">
          Paste any long URL below and get a short, shareable link in seconds.
          Your links are saved locally so you can always come back to them.
        </p>

        {/* Input card */}
        <div className="w-full bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-100 p-4 sm:p-6">
          {/* URL input row */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div
              className={`flex-1 flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 transition-all bg-slate-50 ${
                error
                  ? "border-rose-400 bg-rose-50"
                  : "border-slate-200 focus-within:border-fuchsia-500 focus-within:bg-white"
              }`}
            >
              <svg
                className={`w-5 h-5 flex-shrink-0 ${error ? "text-rose-400" : "text-slate-400"}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
              <input
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (error) setError("");
                }}
                onKeyDown={(e) => e.key === "Enter" && handleShorten()}
                placeholder="https://your-very-long-url-goes-here.com/..."
                className="w-full bg-transparent outline-none text-slate-800 text-sm sm:text-base placeholder:text-slate-400"
              />
            </div>
            <button
              onClick={handleShorten}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-3.5 px-7 rounded-xl bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 text-white font-bold text-sm sm:text-base hover:opacity-90 hover:scale-[1.02] active:scale-95 transition-all shadow-lg hover:shadow-fuchsia-500/30 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 whitespace-nowrap"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Shortening…
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Shorten It
                </>
              )}
            </button>
          </div>

          {/* Optional custom slug row */}
          <div className="mt-3 flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-slate-100 bg-slate-50 focus-within:border-fuchsia-400 focus-within:bg-white transition-all">
            <span className="text-slate-400 text-sm font-semibold whitespace-nowrap select-none">
              sortlink.com/
            </span>
            <input
              type="text"
              value={customSlug}
              onChange={(e) => setCustomSlug(e.target.value.replace(/\s/g, ""))}
              onKeyDown={(e) => e.key === "Enter" && handleShorten()}
              placeholder="custom-slug (optional)"
              className="w-full bg-transparent outline-none text-slate-800 text-sm placeholder:text-slate-400"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="mt-3 text-sm text-rose-500 flex items-center gap-1.5">
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {error}
            </p>
          )}

          {/* Result box */}
          {result && (
            <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col sm:flex-row sm:items-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${result.existed ? "bg-amber-500/20" : "bg-emerald-500/20"}`}>
                <svg className={`w-5 h-5 ${result.existed ? "text-amber-400" : "text-emerald-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-0.5">
                  {result.existed ? "This URL was already shortened" : "Your short link is ready!"}
                </p>
                <p className="text-base sm:text-lg font-bold text-white truncate">{result.short}</p>
                <p className="text-xs text-slate-500 mt-0.5 truncate">{result.original}</p>
              </div>
              <button
                onClick={() => handleCopy(result.short)}
                className={`flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl font-semibold text-sm transition-all active:scale-95 flex-shrink-0 ${
                  copied
                    ? "bg-emerald-500 text-white"
                    : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
                }`}
              >
                {copied ? (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy Link
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Stats row */}
        <div className="w-full mt-6 grid grid-cols-3 gap-3">
          {[
            { label: "Links Shortened", value: "2.4M+" },
            { label: "Clicks Tracked", value: "18M+" },
            { label: "Uptime", value: "99.9%" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl sm:rounded-2xl border border-slate-100 shadow-sm py-4 px-3 text-center">
              <p className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── History Section ────────────────────────────────────── */}
      <section className="w-full max-w-3xl px-4 sm:px-8 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-slate-800">My Saved Links</h2>
            {history.length > 0 && (
              <span className="text-xs font-bold bg-fuchsia-100 text-fuchsia-600 px-2 py-0.5 rounded-full">
                {history.length}
              </span>
            )}
          </div>
          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="text-xs sm:text-sm text-slate-400 hover:text-rose-500 font-semibold transition-colors flex items-center gap-1"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear all
            </button>
          )}
        </div>

        {/* Saved note */}
        {hydrated && history.length > 0 && (
          <p className="text-xs text-slate-400 mb-4 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Links saved to your browser — they&apos;ll be here when you return.
          </p>
        )}

        {/* Empty state */}
        {history.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm py-14 flex flex-col items-center gap-3 text-center">
            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center">
              <svg className="w-7 h-7 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <p className="text-slate-600 font-semibold">No saved links yet</p>
            <p className="text-slate-400 text-sm">Paste a URL above to create your first short link!</p>
          </div>
        ) : (
          /* Scrollable list */
          <div className="overflow-y-auto max-h-[500px] flex flex-col gap-3 pr-1">
            {history.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                {/* Icon */}
                <div className="w-10 h-10 bg-gradient-to-br from-fuchsia-100 to-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-fuchsia-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 text-sm sm:text-base truncate">{item.short}</p>
                  <p className="text-xs sm:text-sm text-slate-400 truncate mt-0.5">{item.original}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      {item.clicks} clicks
                    </span>
                    <span className="text-xs text-slate-300">•</span>
                    <span className="text-xs text-slate-400">{item.date}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleCopy(item.short, item.id)}
                    title="Copy link"
                    className={`p-2.5 rounded-xl transition-all active:scale-95 ${
                      copiedId === item.id
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-slate-100 text-slate-500 hover:bg-fuchsia-50 hover:text-fuchsia-600"
                    }`}
                  >
                    {copiedId === item.id ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    title="Delete"
                    className="p-2.5 rounded-xl bg-slate-100 text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-all active:scale-95"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}