'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

type CartItem = {
  id: number;
  name: string;
  price: number;
  size: string;
  qty: number;
};

const mockCart: CartItem[] = [
  { id: 1, name: 'UNSTUCK BOX LOGO TEE', price: 58, size: 'L', qty: 1 },
  { id: 3, name: 'FOUNDER MODE HOODIE', price: 128, size: 'M', qty: 1 },
];

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>(mockCart);

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  function removeItem(id: number) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function updateQty(id: number, delta: number) {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1
          className="text-6xl md:text-8xl font-black uppercase text-white mb-2 tracking-tighter"
          style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
        >
          YOUR CART
        </h1>
        <div className="w-full h-1 bg-red-600 mb-12" />

        {cart.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-3xl font-black text-red-600 uppercase mb-6">CART EMPTY.</p>
            <p className="text-gray-500 font-mono mb-8">Go get unstuck.</p>
            <Link
              href="/"
              className="inline-block bg-red-600 text-white font-black uppercase text-xl px-12 py-4 brutalist-border add-to-cart-btn"
            >
              BACK TO STORE
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-0">
            {cart.map((item, idx) => (
              <div
                key={item.id}
                className={`flex items-center justify-between py-6 ${
                  idx < cart.length - 1 ? 'border-b-2 border-gray-800' : ''
                }`}
              >
                <div className="flex-1">
                  <p
                    className="text-xl md:text-2xl font-black uppercase text-white tracking-tight"
                    style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
                  >
                    {item.name}
                  </p>
                  <p className="text-gray-500 font-mono text-sm mt-1">SIZE: {item.size}</p>
                </div>
                <div className="flex items-center gap-4 mx-6">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="w-8 h-8 border-2 border-white text-white font-black flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-colors"
                  >
                    −
                  </button>
                  <span className="text-white font-black text-lg w-4 text-center">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="w-8 h-8 border-2 border-white text-white font-black flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-colors"
                  >
                    +
                  </button>
                </div>
                <div className="flex items-center gap-6">
                  <span
                    className="text-xl font-black text-white"
                    style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
                  >
                    ${item.price * item.qty}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 hover:text-white font-mono text-sm uppercase transition-colors"
                  >
                    [REMOVE]
                  </button>
                </div>
              </div>
            ))}

            <div className="mt-12 pt-8 border-t-4 border-red-600">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <p className="text-gray-500 font-mono text-sm uppercase">Total</p>
                  <p
                    className="text-5xl font-black text-white"
                    style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}
                  >
                    ${total}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600 font-mono text-xs mb-2">FREE SHIPPING ON ORDERS OVER $100</p>
                  <p className="text-gray-600 font-mono text-xs">SHIPPING CALCULATED AT CHECKOUT</p>
                </div>
              </div>
              <button className="w-full bg-red-600 text-white font-black uppercase text-2xl py-6 brutalist-border add-to-cart-btn tracking-widest">
                CHECKOUT — ${total}
              </button>
              <Link
                href="/"
                className="block text-center text-gray-600 font-mono text-sm mt-6 hover:text-white transition-colors uppercase"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
