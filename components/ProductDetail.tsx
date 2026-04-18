'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/data/products';

export default function ProductDetail({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  function handleAddToCart() {
    if (!selectedSize) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const bgColor = product.color === 'RED' ? 'bg-red-600' : 'bg-gray-900';
  const textColor = product.color === 'RED' ? 'text-black' : 'text-white';

  return (
    <div className="max-w-7xl mx-auto px-4 pt-28 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        {/* Left: Product Visual */}
        <div className="relative">
          <div
            className={`${bgColor} aspect-square flex items-center justify-center border-2 border-gray-800`}
          >
            {product.badge && (
              <div className="absolute top-4 left-4 bg-red-600 text-white font-black text-xs px-3 py-1 uppercase tracking-widest z-10">
                {product.badge}
              </div>
            )}
            <div className="flex flex-col items-center justify-center gap-3 p-12">
              <div
                className={`text-center font-black uppercase leading-none tracking-tighter ${textColor}`}
                style={{ fontFamily: 'Arial Black, Arial, sans-serif', fontSize: 'clamp(20px, 4vw, 48px)' }}
              >
                {product.name.split(' ').map((word, i) => (
                  <div key={i}>{word}</div>
                ))}
              </div>
              <div
                className={`mt-4 w-24 h-px ${product.color === 'RED' ? 'bg-black' : 'bg-red-600'}`}
              />
              <p
                className={`font-mono text-sm uppercase tracking-widest mt-2 ${product.color === 'RED' ? 'text-black opacity-60' : 'text-gray-500'}`}
              >
                UNSTUCK LABS™
              </p>
            </div>
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 font-mono text-xs text-gray-600 uppercase mb-6">
            <Link href="/" className="hover:text-red-600 transition-colors">HOME</Link>
            <span>/</span>
            <Link href="/" className="hover:text-red-600 transition-colors">{product.category}</Link>
            <span>/</span>
            <span className="text-gray-400">{product.name}</span>
          </div>

          {/* Category */}
          <p className="text-red-600 font-mono text-xs uppercase tracking-[0.3em] mb-2">
            {product.category}
          </p>

          {/* Name */}
          <h1
            className="text-3xl md:text-5xl font-black uppercase text-white leading-none tracking-tighter mb-6"
            style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
          >
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-end gap-4 mb-6">
            <p
              className="text-4xl font-black text-red-600"
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              ${product.price}
            </p>
            <p className="text-gray-600 font-mono text-sm pb-2">USD</p>
          </div>

          <div className="w-full h-px bg-gray-800 mb-6" />

          {/* Description */}
          <p className="text-gray-400 font-mono text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Size select */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <p
                className="text-white font-black uppercase text-sm tracking-widest"
                style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
              >
                SIZE
              </p>
              {!selectedSize && (
                <p className="text-red-600 font-mono text-xs uppercase">SELECT A SIZE</p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[52px] h-12 border-2 font-black uppercase text-sm tracking-widest transition-all ${
                    selectedSize === size
                      ? 'bg-red-600 border-red-600 text-white'
                      : 'bg-transparent border-gray-700 text-gray-400 hover:border-white hover:text-white'
                  }`}
                  style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Qty */}
          <div className="flex items-center gap-4 mb-6">
            <p
              className="text-white font-black uppercase text-sm tracking-widest"
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              QTY
            </p>
            <div className="flex items-center border-2 border-gray-700">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-10 h-10 text-white font-black hover:bg-gray-800 transition-colors"
              >
                −
              </button>
              <span className="w-10 text-center text-white font-black">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="w-10 h-10 text-white font-black hover:bg-gray-800 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            disabled={!selectedSize}
            className={`w-full font-black uppercase text-xl py-5 tracking-widest transition-all ${
              added
                ? 'bg-white text-black cursor-default'
                : selectedSize
                ? 'bg-red-600 text-white brutalist-border add-to-cart-btn cursor-pointer'
                : 'bg-gray-800 text-gray-600 cursor-not-allowed'
            }`}
            style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
          >
            {added ? '✓ ADDED TO CART' : !selectedSize ? 'SELECT SIZE FIRST' : 'ADD TO CART'}
          </button>

          <Link
            href="/cart"
            className="mt-3 block text-center text-gray-600 font-mono text-xs uppercase hover:text-white transition-colors"
          >
            VIEW CART →
          </Link>

          <div className="w-full h-px bg-gray-800 my-8" />

          {/* Details */}
          <div>
            <p
              className="text-white font-black uppercase text-sm tracking-widest mb-4"
              style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
            >
              PRODUCT DETAILS
            </p>
            <ul className="space-y-2">
              {product.details.map((detail, i) => (
                <li key={i} className="text-gray-500 font-mono text-sm flex gap-2">
                  <span className="text-red-600">—</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full h-px bg-gray-800 my-8" />

          {/* Shipping note */}
          <div className="bg-gray-900 border-l-4 border-red-600 p-4">
            <p className="text-white font-black uppercase text-xs tracking-widest mb-1" style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}>
              SHIPPING & RETURNS
            </p>
            <p className="text-gray-500 font-mono text-xs leading-relaxed">
              Ships within 5–7 business days. Free shipping over $100. All sales final — no returns on limited drops.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
