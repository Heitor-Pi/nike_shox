import React from 'react';
import { Expand } from 'lucide-react';
import { EXPLODED_HOTSPOTS } from '../data/productData';

export default function ExplodedViewSection({
  exploded,
  onToggleExploded,
  isHoveringModel,
}) {
  return (
    <section
      id="raio-x"
      className="relative z-20 min-h-screen flex flex-col justify-between px-5 py-24 sm:px-8 lg:px-12 pointer-events-none"
    >
      <div className="mx-auto w-full max-w-7xl flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="border border-zinc-800 bg-[#0D0D0F]/92 p-6 max-w-md pointer-events-auto space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#FF5500] uppercase">
              03 // RAIO-X ESTRUTURAL
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-100">
              Anatomia em 4 Camadas
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Passe o cursor sobre o modelo 3D ou acione a vista explodida abaixo para inspecionar
              cada camada construtiva do Shox R4.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onToggleExploded}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider transition-colors ${
                exploded
                  ? 'bg-[#FF5500] text-white'
                  : 'border border-zinc-700 bg-zinc-900 text-zinc-100 hover:border-zinc-500'
              }`}
            >
              <Expand className="h-3.5 w-3.5" />
              <span>
                {exploded ? 'Fechar Vista Explodida' : 'Ativar Vista Explodida'}
              </span>
            </button>

            <span className="hidden sm:inline font-mono text-[11px] text-zinc-500">
              {isHoveringModel ? 'Desconstrução ativa' : 'Hover no modelo'}
            </span>
          </div>
        </div>

        <div className="border border-zinc-800 bg-[#0D0D0F]/92 p-4 w-full max-w-xs pointer-events-auto self-start">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800">
            <span className="font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
              CAMADAS
            </span>
            <span className="font-mono text-[10px] text-[#FF5500] uppercase">
              {exploded ? 'EXPLODIDO' : 'MONTADO'}
            </span>
          </div>
          <ul className="space-y-2">
            {EXPLODED_HOTSPOTS.map((spot) => (
              <li
                key={spot.id}
                className="flex items-center justify-between text-xs text-zinc-300"
              >
                <span>{spot.title}</span>
                <span className="font-mono text-[10px] text-zinc-500">
                  {exploded ? 'ATIVO' : '—'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex-1" />
    </section>
  );
}
