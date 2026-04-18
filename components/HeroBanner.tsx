'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HeroBanner() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';
  function scramble(word: string, step: number): string {
    return word
      .split('')
      .map((char, i) => {
        if (char === ' ') return ' ';
        if (i < step) return char;
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join('');
  }

  const targetWord = 'UNSTUCK';
  const step = Math.min(tick, targetWord.length);
  const displayed = step >= targetWord.length ? targetWord : scramble(targetWord, step);

  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #FF0000 0, #FF0000 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, #FF0000 0, #FF0000 1px, transparent 1px, transparent 60px)',
        }}
      />

      {/* Red diagonal slash */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full bg-red-600 opacity-5"
        style={{ clipPath: 'polygon(40% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />

      <div className="relative z-10 text-center px-4">
        {/* Eyebrow */}
        <p className="text-red-600 font-mono text-xs md:text-sm uppercase tracking-[0.4em] mb-4">
          DROP 001 — FOUNDERS ONLY
        </p>

        {/* Main headline */}
        <div className="relative mb-2">
          <h1
            className="text-[18vw] md:text-[14vw] font-black uppercase leading-none text-white tracking-tighter glitch"
            style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            data-text={displayed}
          >
            {displayed}
          </h1>
        </div>
        <h2
          className="text-[18vw] md:text-[14vw] font-black uppercase leading-none text-red-600 tracking-tighter"
          style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
        >
          LABS™
        </h2>

        {/* Sub */}
        <p className="text-gray-400 font-mono text-sm md:text-base mt-8 mb-10 max-w-xl mx-auto uppercase tracking-wider">
          Gear built for founders who ship, pivot, and refuse to stay stuck.
          <br />
          <span className="text-red-600">Limited quantities.</span> No restocks.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="#products"
            className="bg-red-600 text-white font-black uppercase text-lg px-12 py-4 brutalist-border add-to-cart-btn tracking-widest"
            style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
          >
            SHOP DROP 001
          </Link>
          <Link
            href="#manifesto"
            className="bg-transparent text-white font-black uppercase text-lg px-12 py-4 brutalist-border-white add-to-cart-btn tracking-widest"
            style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
          >
            OUR MANIFESTO
          </Link>
        </div>

        {/* Stats */}
        <div className="flex gap-12 justify-center mt-16">
          {[
            { val: '48H', label: 'DROP WINDOW' },
            { val: '∞', label: 'FOUNDER ENERGY' },
            { val: '0', label: 'F*CKS GIVEN' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="text-3xl md:text-4xl font-black text-red-600"
                style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
              >
                {stat.val}
              </p>
              <p className="text-gray-600 font-mono text-xs uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <p className="text-gray-600 font-mono text-xs uppercase tracking-widest">SCROLL</p>
        <div className="w-px h-12 bg-gradient-to-b from-red-600 to-transparent" />
      </div>
    </section>
  );
}
