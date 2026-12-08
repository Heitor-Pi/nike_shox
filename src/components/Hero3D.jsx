import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCT } from '../data/productData';

export default function Hero3D() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between px-5 pt-24 pb-10 sm:px-8 lg:px-12"
    >
      {/* Top Editorial Metadata */}
      <div className="relative z-20 mx-auto w-full max-w-7xl flex items-baseline justify-between border-b border-zinc-900 pb-4">
        <p className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
          ARCHIVE 2000 // ENGENHARIA MECÂNICA VISÍVEL
        </p>
        <p className="hidden sm:block font-mono text-[11px] tracking-[0.12em] text-zinc-500 uppercase">
          4 COLUNAS SHOX · CABEDAL MOLDADO
        </p>
      </div>

      {/* Open Center Stage for the 3D Shoe (No overlapping text behind model) */}
      <div className="flex-1" />

      {/* Bottom Split Editorial Footer */}
      <div className="relative z-20 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-t border-zinc-900 pt-6">
        <div className="lg:col-span-7 space-y-2">
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-100 leading-[1.05]">
            Nike Shox R4
          </h1>
          <p className="max-w-lg text-sm text-zinc-400 leading-relaxed">
            Lançado originalmente em 2000, o R4 expõe sua suspensão mecânica traseira em quatro
            colunas de poliuretano acopladas a uma placa estabilizadora Pebax.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-6">
          <div className="text-left lg:text-right">
            <p className="font-mono text-[11px] text-zinc-500 uppercase">
              Preço Flagship
            </p>
            <p className="font-display text-2xl font-bold text-zinc-100 tabular-nums">
              R$ {PRODUCT.price.toFixed(2).replace('.', ',')}
            </p>
            <p className="font-mono text-[11px] text-zinc-500">
              {PRODUCT.installments.count}x de R${' '}
              {PRODUCT.installments.value.toFixed(2).replace('.', ',')} s/ juros
            </p>
          </div>

          <a
            href="#configurador"
            className="inline-flex items-center gap-2.5 bg-[#FF5500] px-6 py-3.5 font-display text-xs font-bold tracking-wider text-white uppercase hover:bg-[#E04B00] transition-colors"
          >
            <span>Garantir Meu Par</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
