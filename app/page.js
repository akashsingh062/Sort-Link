import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center overflow-hidden bg-white">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative w-full flex flex-col items-center justify-center px-4 sm:px-8 pt-24 pb-28 sm:pt-32 sm:pb-36 text-center overflow-hidden">

        {/* Gradient mesh background */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(217,70,239,0.12),transparent)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-rose-400/10 blur-[130px] rounded-full pointer-events-none -z-10" />
        <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-fuchsia-200 bg-fuchsia-50 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse" />
          <span className="text-sm font-semibold text-fuchsia-700 tracking-wide">
            Sort Link 2.0 — Now live
          </span>
        </div>

        <h1 className="max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
          Shorten. Share.{' '}
          <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
            Track everything.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg sm:text-xl text-slate-500 leading-relaxed">
          The smartest URL shortener built for creators, marketers, and teams.
          Beautiful links, real-time analytics, zero clutter.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link href="/generate">
            <button className="group flex items-center gap-2 py-4 px-8 rounded-2xl bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 text-white font-bold text-lg hover:opacity-90 hover:scale-105 transition-all shadow-xl shadow-fuchsia-500/20">
              Start for Free
              <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </Link>
          <Link href="/about">
            <button className="py-4 px-8 rounded-2xl bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:scale-105 transition-all shadow-sm">
              How it works
            </button>
          </Link>
        </div>

        {/* Social proof avatars */}
        <div className="mt-12 flex items-center gap-3">
          <div className="flex -space-x-2">
            {['bg-rose-400','bg-fuchsia-400','bg-indigo-400','bg-violet-400','bg-pink-400'].map((c, i) => (
              <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-500 font-medium">
            Trusted by <span className="text-slate-800 font-bold">12,000+</span> users worldwide
          </p>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────────────── */}
      <section className="w-full bg-slate-900 py-10 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          {[
            { value: '2.4M+', label: 'Links Shortened' },
            { value: '18M+', label: 'Clicks Tracked' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '180+', label: 'Countries Reached' },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-rose-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
                {s.value}
              </p>
              <p className="text-sm text-slate-400 mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────── */}
      <section className="w-full max-w-7xl px-4 sm:px-8 py-20 sm:py-28">
        <div className="text-center mb-16">
          <p className="text-sm font-bold text-fuchsia-500 uppercase tracking-widest mb-3">Features</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Everything you need,{' '}
            <span className="bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
              nothing you don&apos;t
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Powerful tools packed into a simple, beautiful interface that gets out of your way.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: 'M13 10V3L4 14h7v7l9-11h-7z',
              color: 'rose',
              title: 'Lightning Fast',
              desc: 'Shorten any URL in under a second. Our global edge network ensures instant redirects for your audience anywhere in the world.',
            },
            {
              icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
              color: 'fuchsia',
              title: 'Detailed Analytics',
              desc: 'Track every click in real-time. See your top countries, devices, referrers, and hourly trends — all in one dashboard.',
            },
            {
              icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z',
              color: 'indigo',
              title: 'Custom Slugs',
              desc: 'Create branded, memorable links like sortlink.com/launch instead of random characters. Your brand, everywhere.',
            },
            {
              icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
              color: 'violet',
              title: 'Link Protection',
              desc: 'Password-protect sensitive links, set expiration dates, and control exactly who can access your content.',
            },
            {
              icon: 'M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z',
              color: 'pink',
              title: 'One-Click Copy',
              desc: 'Copy any short link to your clipboard instantly. Share to Twitter, LinkedIn, or anywhere else in just two taps.',
            },
            {
              icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4',
              color: 'rose',
              title: 'Saved Locally',
              desc: 'All your links are saved right in your browser. No account needed — come back anytime and they will all be there.',
            },
          ].map((f) => (
            <div key={f.title} className={`group relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all p-8 overflow-hidden`}>
              <div className={`absolute inset-0 bg-gradient-to-br from-${f.color}-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl`} />
              <div className={`w-14 h-14 bg-${f.color}-100 rounded-2xl flex items-center justify-center mb-6 relative z-10`}>
                <svg className={`w-7 h-7 text-${f.color}-500`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={f.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm sm:text-base relative z-10">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
      <section className="w-full bg-slate-50 py-20 sm:py-28 border-y border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-bold text-fuchsia-500 uppercase tracking-widest mb-3">How it works</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Three steps to a shorter link
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line (desktop) */}
            <div className="hidden md:block absolute top-10 left-[calc(16.66%+1rem)] right-[calc(16.66%+1rem)] h-px bg-gradient-to-r from-rose-300 via-fuchsia-300 to-indigo-300" />

            {[
              { step: '01', color: 'rose', title: 'Paste your URL', desc: 'Copy any long, messy URL from your browser and paste it into the Sort Link input field.' },
              { step: '02', color: 'fuchsia', title: 'Click Shorten It', desc: 'Hit the button and we\'ll generate a clean, compact link in under a second — no sign-up needed.' },
              { step: '03', color: 'indigo', title: 'Share & track', desc: 'Copy your new link and share it anywhere. Come back to see how many clicks it\'s collected.' },
            ].map((s) => (
              <div key={s.step} className="flex flex-col items-center text-center">
                <div className={`relative w-20 h-20 rounded-3xl bg-gradient-to-br from-${s.color}-400 to-${s.color}-600 flex items-center justify-center shadow-lg shadow-${s.color}-500/20 mb-6 z-10`}>
                  <span className="text-2xl font-black text-white">{s.step}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-xs">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <Link href="/generate">
              <button className="group flex items-center gap-2.5 py-4 px-9 rounded-2xl bg-slate-900 text-white font-bold text-lg hover:bg-slate-800 hover:scale-105 transition-all shadow-xl">
                Try it now — it&apos;s free
                <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────── */}
      <section className="w-full max-w-7xl px-4 sm:px-8 py-20 sm:py-28">
        <div className="text-center mb-14">
          <p className="text-sm font-bold text-fuchsia-500 uppercase tracking-widest mb-3">Testimonials</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Loved by creators &amp; teams
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: 'Sort Link completely replaced Bitly for our team. The interface is so much cleaner and the analytics are surprisingly deep for a free tool.',
              name: 'Sarah M.',
              role: 'Head of Growth, Bloom Labs',
              color: 'rose',
            },
            {
              quote: 'I use it for every YouTube video description. The local save feature means I never lose track of my links, even without an account.',
              name: 'James K.',
              role: 'Content Creator, 180K subscribers',
              color: 'fuchsia',
            },
            {
              quote: 'We tried five different URL shorteners. Sort Link won on speed, design, and just working without fuss. Highly recommend.',
              name: 'Priya R.',
              role: 'Marketing Lead, Stackworks',
              color: 'indigo',
            },
          ].map((t) => (
            <div key={t.name} className={`bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all p-7 flex flex-col gap-5`}>
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                <div className={`w-9 h-9 rounded-full bg-${t.color}-100 flex items-center justify-center text-${t.color}-600 font-bold text-sm`}>
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA FOOTER ───────────────────────────────────────────────── */}
      <section className="w-full bg-slate-900 py-20 sm:py-28 text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_120%,rgba(217,70,239,0.25),transparent)]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[1200px] h-[400px] bg-gradient-to-r from-rose-500 via-fuchsia-600 to-indigo-600 blur-[160px] rounded-full pointer-events-none opacity-20" />

        <div className="relative z-10 px-4 sm:px-8 max-w-3xl mx-auto">
          <p className="text-sm font-bold text-fuchsia-400 uppercase tracking-widest mb-4">Get started today</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
            Ready to supercharge<br className="hidden sm:block" /> your links?
          </h2>
          <p className="text-base sm:text-xl text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed">
            Join thousands of creators and marketers already using Sort Link to share smarter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link href="/generate">
              <button className="group flex items-center gap-2 py-4 px-10 rounded-2xl bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 text-white font-bold text-lg hover:opacity-90 hover:scale-105 transition-all shadow-2xl shadow-fuchsia-500/20">
                Get Started — It&apos;s Free
                <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </Link>
            <Link href="/contact">
              <button className="py-4 px-10 rounded-2xl bg-white/10 text-white font-bold text-lg border border-white/15 hover:bg-white/15 hover:scale-105 transition-all">
                Contact Sales
              </button>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
