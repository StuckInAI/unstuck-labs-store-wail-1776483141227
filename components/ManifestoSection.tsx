export default function ManifestoSection() {
  const lines = [
    'WE REFUSE TO STAY STUCK.',
    'WE BUILD WHEN IT HURTS.',
    'WE SHIP BEFORE WE\'RE READY.',
    'WE PIVOT WITHOUT APOLOGY.',
    'WE DON\'T WAIT FOR PERMISSION.',
    'WE WEAR OUR FAILURES LIKE BADGES.',
    'WE ARE UNSTUCK LABS.',
  ];

  return (
    <section id="manifesto" className="bg-red-600 py-20 px-4 overflow-hidden relative">
      {/* Big background text */}
      <div
        className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none"
        aria-hidden="true"
      >
        <p
          className="text-black font-black uppercase text-[20vw] leading-none tracking-tighter whitespace-nowrap"
          style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
        >
          UNSTUCK
        </p>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <p className="text-black font-mono text-xs uppercase tracking-[0.4em] mb-8 opacity-70">
          — THE MANIFESTO
        </p>

        <div className="flex flex-col gap-2">
          {lines.map((line, i) => (
            <p
              key={i}
              className={`font-black uppercase leading-tight tracking-tighter ${
                i === lines.length - 1
                  ? 'text-black text-3xl md:text-5xl mt-6'
                  : 'text-white text-2xl md:text-4xl'
              }`}
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              {line}
            </p>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <div className="bg-black text-white px-8 py-4 brutalist-border-white inline-flex flex-col">
            <p className="font-black uppercase text-2xl" style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}>JOIN THE LABS</p>
            <p className="font-mono text-xs text-gray-400 mt-1">Newsletter for founders. No fluff.</p>
            <div className="flex mt-3 border-2 border-gray-700">
              <input
                type="email"
                placeholder="YOUR@EMAIL.COM"
                className="bg-transparent text-white font-mono text-sm px-3 py-2 flex-1 outline-none placeholder-gray-600"
              />
              <button
                className="bg-red-600 text-white font-black uppercase text-xs px-4 py-2 hover:bg-white hover:text-black transition-colors"
                style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
              >
                JOIN
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2 justify-center">
            {[
              '→ Weekly founder dispatches',
              '→ First access to drops',
              '→ No sponsored content. Ever.',
            ].map((item) => (
              <p key={item} className="text-black font-mono text-sm opacity-80">{item}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
