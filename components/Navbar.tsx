'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b-4 border-red-600">
      <div className="flex items-center justify-between px-4 md:px-8 py-3">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span
            className="text-white font-black text-xl md:text-2xl uppercase tracking-tighter group-hover:text-red-600 transition-colors"
            style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
          >
            UNSTUCK
          </span>
          <span
            className="text-red-600 font-black text-xl md:text-2xl uppercase tracking-tighter group-hover:text-white transition-colors"
            style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
          >
            LABS™
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['NEW', 'TOPS', 'BOTTOMS', 'ACCESSORIES', 'SALE'].map((item) => (
            <Link
              key={item}
              href={`/#${item.toLowerCase()}`}
              className="text-white font-mono text-sm uppercase tracking-widest hover:text-red-600 transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="bg-red-600 text-white font-black uppercase text-sm px-4 py-2 hover:bg-white hover:text-black transition-colors tracking-widest"
            style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
          >
            CART [2]
          </Link>
          <button
            className="md:hidden text-white font-black text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t-2 border-red-600 px-4 py-6 flex flex-col gap-4">
          {['NEW', 'TOPS', 'BOTTOMS', 'ACCESSORIES', 'SALE'].map((item) => (
            <Link
              key={item}
              href={`/#${item.toLowerCase()}`}
              className="text-white font-mono text-lg uppercase tracking-widest hover:text-red-600 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              — {item}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
