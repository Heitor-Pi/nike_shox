import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { PRODUCT } from '../data/productData';

export default function StickyBuyBar({
  visible,
  selectedSize,
  onSelectSize,
  onAddToCart,
}) {
  const sizeObj =
    PRODUCT.sizes.find((s) => s.br === selectedSize) || PRODUCT.sizes[3];

  return (
    <div
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-3xl transition-all duration-300 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-10 opacity-0 pointer-events-none'
      }`}
    >
      <div className="border border-zinc-800 bg-[#0D0D0F]/95 px-4 py-3 sm:px-5 shadow-2xl flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display text-sm font-bold text-zinc-100 leading-tight">
            {PRODUCT.name}
          </p>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-zinc-300 tabular-nums">
              R$ {PRODUCT.price.toFixed(2).replace('.', ',')}
            </span>
            {sizeObj.stock <= 3 && (
              <span className="hidden md:inline-block font-mono text-[10px] text-[#FF5500]">
                · Restam {sizeObj.stock} no tam {sizeObj.br}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <label htmlFor="sticky-size" className="sr-only">
            Selecionar numeração
          </label>
          <select
            id="sticky-size"
            value={selectedSize}
            onChange={(e) => onSelectSize(Number(e.target.value))}
            className="border border-zinc-800 bg-[#111114] px-3 py-2.5 font-mono text-xs font-semibold text-zinc-100 focus:border-[#FF5500] focus:outline-none"
          >
            {PRODUCT.sizes.map((s) => (
              <option key={s.br} value={s.br}>
                Tam {s.br}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => onAddToCart(selectedSize)}
            className="inline-flex items-center gap-2 bg-[#FF5500] px-4 sm:px-5 py-2.5 font-display text-xs font-bold tracking-wider text-white uppercase hover:bg-[#E04B00] transition-colors"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Garantir Meu Par</span>
          </button>
        </div>
      </div>
    </div>
  );
}
