import Link from 'next/link';
import { products } from '@/data/products';

function ProductCard({ product }: { product: typeof products[0] }) {
  const bgColor = product.color === 'RED' ? 'bg-red-600' : 'bg-gray-900';
  const textColor = product.color === 'RED' ? 'text-black' : 'text-white';

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="relative overflow-hidden border-2 border-gray-800 hover:border-red-600 transition-colors duration-200">
        {/* Product image placeholder */}
        <div
          className={`${bgColor} aspect-square flex items-center justify-center relative`}
        >
          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3 bg-red-600 text-white font-black text-xs px-2 py-1 uppercase tracking-widest z-10">
              {product.badge}
            </div>
          )}
          {product.soldOut && (
            <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center z-10">
              <p
                className="text-white font-black text-2xl uppercase tracking-widest border-4 border-white px-4 py-2 rotate-[-10deg]"
                style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
              >
                SOLD OUT
              </p>
            </div>
          )}
          {/* Minimal product art */}
          <div className="flex flex-col items-center justify-center gap-2 p-8 w-full h-full">
            <div
              className={`text-center font-black uppercase leading-none tracking-tighter ${textColor}`}
              style={{ fontFamily: 'Arial Black, Arial, sans-serif', fontSize: 'clamp(12px, 3vw, 24px)' }}
            >
              {product.name.split(' ').map((word, i) => (
                <div key={i}>{word}</div>
              ))}
            </div>
            <div
              className={`mt-4 w-16 h-px ${product.color === 'RED' ? 'bg-black' : 'bg-red-600'}`}
            />
            <p
              className={`font-mono text-xs uppercase tracking-widest mt-2 ${product.color === 'RED' ? 'text-black opacity-70' : 'text-gray-600'}`}
            >
              UNSTUCK LABS
            </p>
          </div>

          {/* Hover overlay */}
          <div className="product-overlay absolute inset-0 bg-red-600 opacity-0 transition-opacity duration-200 flex items-center justify-center">
            <p
              className="text-white font-black uppercase text-xl tracking-widest"
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              VIEW ITEM
            </p>
          </div>
        </div>

        {/* Info */}
        <div className="bg-black border-t-2 border-gray-800 group-hover:border-red-600 transition-colors p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-400 font-mono text-xs uppercase tracking-widest mb-1">
                {product.category}
              </p>
              <p
                className="text-white font-black uppercase text-sm leading-tight tracking-tight"
                style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
              >
                {product.name}
              </p>
            </div>
            <p
              className="text-red-600 font-black text-lg shrink-0 ml-2"
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              ${product.price}
            </p>
          </div>
          <div className="flex gap-1 mt-2 flex-wrap">
            {product.sizes.slice(0, 4).map((size) => (
              <span
                key={size}
                className="border border-gray-700 text-gray-500 font-mono text-xs px-1.5 py-0.5 uppercase"
              >
                {size}
              </span>
            ))}
            {product.sizes.length > 4 && (
              <span className="text-gray-600 font-mono text-xs self-center">+{product.sizes.length - 4}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function ProductGrid() {
  return (
    <section id="products" className="bg-black py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-red-600 font-mono text-xs uppercase tracking-[0.4em] mb-2">DROP 001</p>
            <h2
              className="text-5xl md:text-7xl font-black uppercase text-white leading-none tracking-tighter"
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              THE COLLECTION
            </h2>
          </div>
          <p className="text-gray-500 font-mono text-sm uppercase tracking-wider max-w-xs">
            {products.length} items. Limited run. When it&apos;s gone, it&apos;s gone.
          </p>
        </div>

        <div className="w-full h-1 bg-red-600 mb-10" />

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
