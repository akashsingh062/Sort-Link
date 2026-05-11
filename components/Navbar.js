"use client";
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="relative flex flex-col md:flex-row md:items-center justify-between px-4 md:px-8 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm sticky top-0 z-50 transition-all">
      <div className="flex items-center justify-between w-full md:w-auto">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative overflow-hidden rounded-xl bg-purple-50 p-1 transition-all group-hover:scale-105 group-hover:shadow-md">
            <Image src="/logo.png" alt="logo" width={40} height={40} className="rounded-lg" />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">Sort Link</h1>
        </Link>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          )}
        </button>
      </div>
      
      {/* Desktop Links */}
      <ul className="hidden md:flex items-center gap-8 font-medium text-gray-600">
        <li><Link href="/" className="hover:text-purple-600 transition-colors">Home</Link></li>
        <li><Link href="/about" className="hover:text-purple-600 transition-colors">About</Link></li>
        <li><Link href="/generate" className="hover:text-purple-600 transition-colors">Shorten</Link></li>
        <li><Link href="/contact" className="hover:text-purple-600 transition-colors">Contact us</Link></li>
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden md:flex items-center gap-4">
        <Link href="https://github.com/akashsingh062/Sort-Link" target="_blank" rel="noopener noreferrer">
          <button className="py-2.5 px-5 rounded-xl bg-white text-slate-700 font-semibold border border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:text-purple-600 hover:scale-105 transition-all shadow-sm flex items-center gap-2">
            GitHub
          </button>
        </Link>
        <Link href="/generate">
          <button className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 text-white font-semibold hover:opacity-90 hover:scale-105 transition-all shadow-md hover:shadow-fuchsia-500/30">
            Try Now
          </button>
        </Link>
      </div>

      {/* Mobile Menu Dropdown Pop-up */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-[100%] left-0 w-full bg-white/95 backdrop-blur-xl shadow-2xl border-b border-slate-100 flex flex-col px-8 py-8 gap-6 animate-in slide-in-from-top-2 fade-in duration-200 z-50">
          <ul className="flex flex-col gap-6 font-semibold text-slate-700 text-lg">
            <li><Link href="/" onClick={() => setIsMenuOpen(false)} className="block hover:text-rose-500 transition-colors">Home</Link></li>
            <li><Link href="/about" onClick={() => setIsMenuOpen(false)} className="block hover:text-fuchsia-500 transition-colors">About</Link></li>
            <li><Link href="/generate" onClick={() => setIsMenuOpen(false)} className="block hover:text-indigo-500 transition-colors">Shorten</Link></li>
            <li><Link href="/contact" onClick={() => setIsMenuOpen(false)} className="block hover:text-purple-500 transition-colors">Contact us</Link></li>
          </ul>
          <div className="flex flex-col gap-4 mt-2 pt-6 border-t border-slate-100">
            <Link href="https://github.com/akashsingh062/SortLink" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="w-full">
              <button className="w-full py-3.5 px-5 rounded-xl bg-slate-50 text-slate-900 font-bold border border-slate-200 hover:bg-slate-100 transition-all shadow-sm">
                GitHub
              </button>
            </Link>
            <Link href="/generate" onClick={() => setIsMenuOpen(false)} className="w-full">
              <button className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 text-white font-bold hover:opacity-90 transition-all shadow-md">
                Try Now
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar