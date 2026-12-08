import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { PRODUCT } from '../data/productData';

export default function Navbar({ cartCount, onOpenCart }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-zinc-900 bg-[#09090B]/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#hero" className="flex items-baseline gap-3">
          <span className="font-display text-sm font-bold tracking-wider text-zinc-100 uppercase">
            {PRODUCT.name}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-zinc-500">
            {PRODUCT.sku}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-wide text-zinc-400">
          <a href="#hero" className="hover:text-zinc-100 transition-colors">
            Visão Geral
          </a>
          <a href="#scrollytelling" className="hover:text-zinc-100 transition-colors">
            Engenharia
          </a>
          <a href="#raio-x" className="hover:text-zinc-100 transition-colors">
            Raio-X
          </a>
          <a href="#configurador" className="hover:text-zinc-100 transition-colors">
            Comprar
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex items-center gap-2 border border-zinc-800 bg-[#111114] px-3.5 py-2 text-xs font-medium text-zinc-100 hover:border-zinc-600 transition-colors"
        >
          <ShoppingBag className="h-3.5 w-3.5 text-zinc-300" />
          <span>Sacola</span>
          <span className="font-mono text-[11px] text-[#FF5500]">
            ({cartCount})
          </span>
        </button>
      </div>
    </header>
  );
}
