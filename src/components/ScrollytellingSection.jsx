import React from 'react';
import { TESTIMONIALS } from '../data/productData';

export default function ScrollytellingSection() {
  const specs = [
    {
      index: '01',
      title: '4 Colunas de Propulsão',
      desc: 'Pilares traseiros em poliuretano de alta densidade que comprimem sob carga vertical e devolvem energia elástica na transição.',
      stat: 'POLIURETANO ALTA DENSIDADE',
    },
    {
      index: '02',
      title: 'Placa Estabilizadora Pebax®',
      desc: 'Posicionada entre as colunas e o cabedal para distribuir a força lateralmente, eliminando torções no contato inicial.',
      stat: 'DISPERSÃO DE IMPACTO',
    },
    {
      index: '03',
      title: 'Cabedal Termomoldado',
      desc: 'Estrutura sintética com nervuras laterais e perfurações cortadas a laser para travamento anatômico e ventilação contínua.',
      stat: 'PERFURAÇÃO A LASER',
    },
  ];

  return (
    <section
      id="scrollytelling"
      className="relative z-20 min-h-[155vh] px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-zinc-800 bg-[#0D0D0F]/92 p-6 sm:p-8 space-y-3">
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#FF5500] uppercase">
              02 // ZOOM TÉCNICO
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100 leading-tight">
              Suspensão mecânica aplicada à corrida urbana.
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Diferente das entressolas de espuma convencionais, o sistema Nike Shox atua por
              compressão mecânica visível no calcanhar.
            </p>
          </div>

          <div className="border border-zinc-800 bg-[#0D0D0F]/92 divide-y divide-zinc-800/80">
            {specs.map((item) => (
              <div key={item.index} className="p-5 sm:p-6 space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                  <span>
                    {item.index} — {item.stat}
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Contextualized Social Proof */}
          <div className="border border-zinc-800 bg-[#0D0D0F]/92 p-5 space-y-2">
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 uppercase">
              <span>{TESTIMONIALS[0].tag}</span>
              <span className="text-[#FF5500]">5.0 / 5.0</span>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">
              “{TESTIMONIALS[0].quote}”
            </p>
            <p className="font-mono text-[11px] text-zinc-500">
              {TESTIMONIALS[0].author} · {TESTIMONIALS[0].city} · Tam {TESTIMONIALS[0].size}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 hidden lg:block pointer-events-none" />
      </div>
    </section>
  );
}
