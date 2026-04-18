'use client';
import { useState, useEffect } from 'react';

function getTimeLeft() {
  const now = new Date();
  const target = new Date(now);
  target.setHours(now.getHours() + 47);
  target.setMinutes(now.getMinutes() + 23);
  target.setSeconds(now.getSeconds() + 11);
  const diff = target.getTime() - Date.now();
  const h = Math.floor(diff / 1000 / 60 / 60);
  const m = Math.floor((diff / 1000 / 60) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { h, m, s };
}

export default function DropTimer() {
  const [time, setTime] = useState({ h: 47, m: 23, s: 11 });

  useEffect(() => {
    const start = Date.now();
    const initial = { h: 47, m: 23, s: 11 };
    const totalStart = initial.h * 3600 + initial.m * 60 + initial.s;

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      const remaining = Math.max(totalStart - elapsed, 0);
      setTime({
        h: Math.floor(remaining / 3600),
        m: Math.floor((remaining % 3600) / 60),
        s: remaining % 60,
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  function pad(n: number): string {
    return n.toString().padStart(2, '0');
  }

  return (
    <section className="bg-black border-b-4 border-red-600 py-8 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-red-600 font-mono text-xs uppercase tracking-[0.3em] mb-1">DROP 001 ENDS IN</p>
          <p
            className="text-white font-black uppercase text-sm tracking-widest"
            style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
          >
            LIMITED QUANTITIES — NO RESTOCK
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[
            { val: pad(time.h), label: 'HRS' },
            { val: pad(time.m), label: 'MIN' },
            { val: pad(time.s), label: 'SEC' },
          ].map((unit, idx) => (
            <div key={unit.label} className="flex items-center gap-2">
              <div className="bg-red-600 px-4 py-2 min-w-[72px] text-center">
                <p
                  className="text-white font-black text-4xl leading-none"
                  style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
                >
                  {unit.val}
                </p>
                <p className="text-red-200 font-mono text-xs uppercase tracking-widest mt-1">{unit.label}</p>
              </div>
              {idx < 2 && (
                <span
                  className="text-red-600 font-black text-3xl animate-flash"
                  style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="text-right">
          <p className="text-gray-600 font-mono text-xs uppercase tracking-widest">UNITS REMAINING</p>
          <p
            className="text-red-600 font-black text-3xl"
            style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
          >
            47
          </p>
        </div>
      </div>
    </section>
  );
}
