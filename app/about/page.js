import Link from 'next/link';

export const metadata = {
  title: 'About | Sort Link',
  description: 'Learn more about Sort Link — the team, mission, and values behind the smartest URL shortener on the web.',
};

export default function About() {
  return (
    <main className="flex min-h-screen flex-col items-center overflow-hidden bg-white">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative w-full flex flex-col items-center justify-center px-4 sm:px-8 pt-24 pb-24 sm:pt-32 sm:pb-32 text-center overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(217,70,239,0.10),transparent)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-rose-400/10 blur-[130px] rounded-full pointer-events-none -z-10" />

        <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-fuchsia-200 bg-fuchsia-50 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse" />
          <span className="text-sm font-semibold text-fuchsia-700 tracking-wide">Our Story</span>
        </div>

        <h1 className="max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
          Built by people who{' '}
          <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
            hate bad UX.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg sm:text-xl text-slate-500 leading-relaxed">
          We were tired of clunky, ad-infested URL shorteners that made a simple task feel like a chore.
          So we built Sort Link — fast, clean, and powerful by default.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link href="/generate">
            <button className="group flex items-center gap-2 py-4 px-8 rounded-2xl bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 text-white font-bold text-lg hover:opacity-90 hover:scale-105 transition-all shadow-xl shadow-fuchsia-500/20">
              Try Sort Link
              <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </Link>
          <Link href="/contact">
            <button className="py-4 px-8 rounded-2xl bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:scale-105 transition-all shadow-sm">
              Get in touch
            </button>
          </Link>
        </div>
      </section>

      {/* ── MISSION CARD ─────────────────────────────────────────────── */}
      <section className="w-full max-w-6xl px-4 sm:px-8 pb-20 sm:pb-28">
        <div className="relative bg-slate-900 rounded-3xl overflow-hidden p-8 sm:p-14 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Glow orbs */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-fuchsia-600/20 blur-[80px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/15 blur-[80px] rounded-full pointer-events-none" />

          <div className="relative z-10">
            <p className="text-sm font-bold text-fuchsia-400 uppercase tracking-widest mb-4">Our Mission</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-6">
              Simplifying the web,<br />one link at a time.
            </h2>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              Every link shared is a bridge between you and your audience. We believe that bridge
              should be fast, beautiful, and give you the insights you need to make better decisions.
            </p>
          </div>

          <div className="relative z-10 flex flex-col gap-5">
            {[
              { label: 'Founded', value: '2024' },
              { label: 'Team size', value: '12 people' },
              { label: 'Links created', value: '2.4 million' },
              { label: 'Countries served', value: '180+' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-4 px-5 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-slate-400 text-sm font-medium">{item.label}</span>
                <span className="text-white font-bold text-sm sm:text-base">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────────────────── */}
      <section className="w-full bg-slate-50 py-20 sm:py-28 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-bold text-fuchsia-500 uppercase tracking-widest mb-3">What drives us</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Our core values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                color: 'rose',
                title: 'Simplicity first',
                desc: 'Complex tools slow everyone down. We obsess over removing friction from every interaction so you can focus on what matters.',
              },
              {
                num: '02',
                color: 'fuchsia',
                title: 'Uncompromising speed',
                desc: 'Every millisecond counts when your audience clicks a link. Our global edge network makes sure they never wait.',
              },
              {
                num: '03',
                color: 'indigo',
                title: 'Privacy by default',
                desc: 'We provide powerful analytics without compromising the privacy of your audience. No cross-site tracking, ever.',
              },
              {
                num: '04',
                color: 'violet',
                title: 'Radical transparency',
                desc: 'No dark patterns, no surprise fees. We tell you exactly what you get, what we collect, and how it all works.',
              },
              {
                num: '05',
                color: 'pink',
                title: 'Built for everyone',
                desc: 'Whether you are a solo creator or a Fortune 500 team, Sort Link works beautifully at any scale.',
              },
              {
                num: '06',
                color: 'rose',
                title: 'Always improving',
                desc: 'We ship updates weekly based on real user feedback. If something feels off, we want to hear about it and fix it.',
              },
            ].map((v) => (
              <div key={v.num} className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all p-7">
                <div className={`w-10 h-10 rounded-xl bg-${v.color}-100 flex items-center justify-center mb-5`}>
                  <span className={`text-${v.color}-600 font-extrabold text-sm`}>{v.num}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-slate-500 text-sm sm:text-base leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ─────────────────────────────────────────────────────── */}
      <section className="w-full max-w-6xl px-4 sm:px-8 py-20 sm:py-28">
        <div className="text-center mb-14">
          <p className="text-sm font-bold text-fuchsia-500 uppercase tracking-widest mb-3">The people</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Meet the team
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
            A small, fully-remote team obsessed with great developer tools and clean design.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: 'Alex Chen', role: 'Co-founder & CEO', color: 'from-rose-400 to-fuchsia-500', initial: 'AC' },
            { name: 'Priya Nair', role: 'Co-founder & CTO', color: 'from-fuchsia-400 to-indigo-500', initial: 'PN' },
            { name: 'Marco Silva', role: 'Head of Design', color: 'from-indigo-400 to-violet-500', initial: 'MS' },
            { name: 'Yuki Tanaka', role: 'Lead Engineer', color: 'from-violet-400 to-pink-500', initial: 'YT' },
          ].map((m) => (
            <div key={m.name} className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all p-6 flex flex-col items-center text-center">
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center text-white text-2xl font-extrabold mb-4 group-hover:scale-105 transition-transform shadow-lg`}>
                {m.initial}
              </div>
              <h3 className="text-base font-bold text-slate-900">{m.name}</h3>
              <p className="text-sm text-slate-400 mt-1">{m.role}</p>
              <div className="flex items-center gap-2 mt-4">
                <div className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer transition-colors">
                  <svg className="w-3.5 h-3.5 text-slate-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </div>
                <div className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer transition-colors">
                  <svg className="w-3.5 h-3.5 text-slate-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────────────────────────── */}
      <section className="w-full bg-slate-50 py-20 sm:py-28 border-y border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-bold text-fuchsia-500 uppercase tracking-widest mb-3">Our journey</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              How we got here
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-rose-300 via-fuchsia-300 to-indigo-300 -translate-x-1/2" />

            <div className="flex flex-col gap-10">
              {[
                { year: 'Jan 2024', color: 'rose', title: 'The idea', desc: 'Frustrated by every existing URL shortener, Alex and Priya sketch Sort Link on a whiteboard after a team standup.' },
                { year: 'Apr 2024', color: 'fuchsia', title: 'First launch', desc: 'Version 1.0 ships with basic shortening. 200 users sign up in the first 48 hours entirely through word of mouth.' },
                { year: 'Aug 2024', color: 'indigo', title: 'Analytics arrive', desc: 'We add real-time click tracking, device data, and geography. Users go wild. Growth doubles month-over-month.' },
                { year: 'Jan 2025', color: 'violet', title: 'Custom slugs', desc: 'Branded links land. Teams and creators can now own their link identity completely.' },
                { year: 'May 2026', color: 'pink', title: 'Sort Link 2.0', desc: 'A complete redesign, local link saving, and a brand new API — our biggest release yet.' },
              ].map((e, i) => (
                <div key={e.year} className={`relative flex items-start gap-6 sm:gap-0 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                  {/* Content */}
                  <div className={`flex-1 ${i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:text-left'} pl-12 sm:pl-0`}>
                    <span className={`text-xs font-bold text-${e.color}-500 uppercase tracking-widest`}>{e.year}</span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2">{e.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{e.desc}</p>
                  </div>

                  {/* Dot */}
                  <div className={`absolute left-5 sm:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-${e.color}-400 to-${e.color}-600 border-4 border-slate-50 shadow-sm z-10`} />

                  {/* Spacer for opposite side (desktop) */}
                  <div className="hidden sm:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="w-full bg-slate-900 py-20 sm:py-28 text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_120%,rgba(217,70,239,0.25),transparent)]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[1200px] h-[400px] bg-gradient-to-r from-rose-500 via-fuchsia-600 to-indigo-600 blur-[160px] rounded-full pointer-events-none opacity-20" />

        <div className="relative z-10 px-4 sm:px-8 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
            Ready to join us?
          </h2>
          <p className="text-base sm:text-xl text-slate-400 mb-10 leading-relaxed">
            Start shortening links for free today — no account, no credit card, no nonsense.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link href="/generate">
              <button className="group flex items-center gap-2 py-4 px-10 rounded-2xl bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 text-white font-bold text-lg hover:opacity-90 hover:scale-105 transition-all shadow-2xl shadow-fuchsia-500/20">
                Get Started Free
                <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </Link>
            <Link href="/contact">
              <button className="py-4 px-10 rounded-2xl bg-white/10 text-white font-bold text-lg border border-white/15 hover:bg-white/15 hover:scale-105 transition-all">
                Talk to the team
              </button>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
