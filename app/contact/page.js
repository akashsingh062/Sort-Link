export const metadata = {
  title: 'Contact Us | Sort Link',
  description: 'Get in touch with the Sort Link team.',
};

export default function Contact() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-slate-50 overflow-hidden relative">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-rose-400/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>
      
      <section className="w-full max-w-7xl px-4 sm:px-8 py-16 sm:py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 relative z-10">
        
        {/* Left: Contact Info */}
        <div className="flex flex-col justify-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-slate-200 bg-white shadow-sm self-start">
            <span className="text-sm font-semibold bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
              Contact Us
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6">
            Let&apos;s start a <br />
            <span className="bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">conversation.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-md">
            Have questions about our pricing, API, or just want to say hi? Fill out the form and our team will get back to you within 24 hours.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-rose-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Email us at</p>
                <p className="text-slate-600">hello@sortlink.com</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-indigo-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Our Office</p>
                <p className="text-slate-600">123 Short Street, Tech City, 10010</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl border border-slate-100">
          <form className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700">First Name</label>
                <input type="text" placeholder="John" className="px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 outline-none transition-all" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700">Last Name</label>
                <input type="text" placeholder="Doe" className="px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 outline-none transition-all" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700">Email Address</label>
              <input type="email" placeholder="john@example.com" className="px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 outline-none transition-all" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700">Message</label>
              <textarea rows="5" placeholder="How can we help you?" className="px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 outline-none transition-all resize-none"></textarea>
            </div>

            <button type="button" className="mt-4 py-4 px-8 w-full rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 active:scale-95 transition-all shadow-xl">
              Send Message
            </button>
          </form>
        </div>

      </section>
    </main>
  );
}
