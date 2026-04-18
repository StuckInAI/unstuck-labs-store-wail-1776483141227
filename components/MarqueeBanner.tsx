export default function MarqueeBanner() {
  const items = [
    'UNSTUCK LABS',
    'DROP 001',
    'FOUNDER GEAR',
    'BUILD SHIP REPEAT',
    'PIVOT OR DIE',
    'FOUNDER MODE',
    'NO ROADMAP',
    'SHIP IT',
  ];

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="relative bg-red-600 border-y-4 border-black overflow-hidden py-3">
      <div className="marquee-container">
        <div className="animate-marquee flex gap-0 shrink-0">
          {repeated.map((item, i) => (
            <span
              key={i}
              className="text-black font-black uppercase text-sm tracking-widest px-8 whitespace-nowrap"
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              {item} <span className="text-white">★</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee2 flex gap-0 shrink-0">
          {repeated.map((item, i) => (
            <span
              key={i}
              className="text-black font-black uppercase text-sm tracking-widest px-8 whitespace-nowrap"
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              {item} <span className="text-white">★</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
