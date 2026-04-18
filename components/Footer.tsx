import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black border-t-4 border-red-600">
      {/* Top row */}
      <div className="border-b border-gray-900 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <p
                className="text-white font-black text-4xl uppercase tracking-tighter leading-none"
                style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
              >
                UNSTUCK
              </p>
              <p
                className="text-red-600 font-black text-4xl uppercase tracking-tighter leading-none"
                style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
              >
                LABS™
              </p>
            </div>
            <p className="text-gray-600 font-mono text-xs leading-relaxed max-w-xs uppercase tracking-wider">
              A startup studio for founders who refuse to stay stuck. We build, ship, and repeat.
            </p>
            <div className="flex gap-4 mt-6">
              {['TW', 'IG', 'LI'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-8 h-8 border-2 border-gray-700 text-gray-600 font-black text-xs flex items-center justify-center hover:border-red-600 hover:text-red-600 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Store */}
          <div>
            <p
              className="text-white font-black uppercase text-sm tracking-widest mb-4"
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              STORE
            </p>
            <ul className="space-y-2">
              {['New Arrivals', 'Tops', 'Bottoms', 'Accessories', 'Sale'].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-gray-600 font-mono text-xs uppercase tracking-wider hover:text-red-600 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <p
              className="text-white font-black uppercase text-sm tracking-widest mb-4"
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              INFO
            </p>
            <ul className="space-y-2">
              {['About', 'Shipping', 'Returns', 'Size Guide', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-gray-600 font-mono text-xs uppercase tracking-wider hover:text-red-600 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-gray-700 font-mono text-xs uppercase tracking-widest">
            © {year} UNSTUCK LABS. ALL RIGHTS RESERVED.
          </p>
          <p className="text-gray-800 font-mono text-xs uppercase tracking-widest">
            BUILT BY FOUNDERS. FOR FOUNDERS.
          </p>
        </div>
      </div>
    </footer>
  );
}
