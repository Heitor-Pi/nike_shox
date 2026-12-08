import React, { useState } from 'react';
import { Check, MapPin, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { LIGHTING_MODES, PRODUCT, TESTIMONIALS } from '../data/productData';

export default function CheckoutConfigurator({
  selectedSize,
  onSelectSize,
  lightingMode,
  onChangeLightingMode,
  onAddToCart,
}) {
  const [cep, setCep] = useState('');
  const [shippingResult, setShippingResult] = useState(null);

  const selectedSizeObj =
    PRODUCT.sizes.find((s) => s.br === selectedSize) || PRODUCT.sizes[3];

  const pixPrice = PRODUCT.price * (1 - PRODUCT.pixDiscountPercent / 100);

  const handleCepChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 8);
    const formatted = raw.length > 5 ? `${raw.slice(0, 5)}-${raw.slice(5)}` : raw;
    setCep(formatted);
    if (raw.length < 8) {
      setShippingResult(null);
    }
  };

  const handleCalculateShipping = (e) => {
    e.preventDefault();
    const digits = cep.replace(/\D/g, '');
    if (digits.length !== 8) return;

    const firstDigit = Number(digits[0]);
    const isSoutheast = firstDigit >= 0 && firstDigit <= 3;

    setShippingResult({
      cep,
      expressDays: isSoutheast ? '1 a 2 dias úteis' : '2 a 4 dias úteis',
      expressPrice: 'Grátis',
      region: isSoutheast ? 'Sudeste Express' : 'Nacional Prioritário',
    });
  };

  return (
    <section
      id="configurador"
      className="relative z-20 min-h-screen px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Lighting Presets + Verified Reviews */}
        <div className="lg:col-span-6 space-y-6">
          <div className="border border-zinc-800 bg-[#0D0D0F]/92 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                AMBIENTE DO VISOR 3D
              </span>
              <span className="font-mono text-[10px] text-zinc-500 uppercase">
                ARRASTE O TÊNIS PARA GIRAR
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {LIGHTING_MODES.map((mode) => {
                const active = lightingMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => onChangeLightingMode(mode.id)}
                    className={`border p-3 text-left transition-colors ${
                      active
                        ? 'border-[#FF5500] bg-[#FF5500]/10 text-zinc-100'
                        : 'border-zinc-800 bg-[#111114] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    <p className="font-display text-xs font-semibold">
                      {mode.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-zinc-500">
                      {mode.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TESTIMONIALS.slice(1).map((item) => (
              <div
                key={item.id}
                className="border border-zinc-800 bg-[#0D0D0F]/92 p-4 space-y-2"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 uppercase">
                  <span>{item.tag}</span>
                  <span className="text-[#FF5500]">5.0</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  “{item.quote}”
                </p>
                <p className="font-mono text-[10px] text-zinc-500">
                  {item.author} · {item.city} · Tam {item.size}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Clean Nike-style Buy Box */}
        <div className="lg:col-span-6">
          <div className="border border-zinc-800 bg-[#0D0D0F]/95 p-6 sm:p-8 space-y-6">
            <div className="space-y-2 border-b border-zinc-800 pb-5">
              <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500 uppercase">
                <span>{PRODUCT.sku}</span>
                <span className="text-zinc-300">PRONTA ENTREGA</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
                {PRODUCT.name}
              </h2>
              <p className="text-sm text-zinc-400">Edição Archive Y2K</p>

              <div className="pt-2 flex flex-wrap items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-zinc-100 tabular-nums">
                  R$ {pixPrice.toFixed(2).replace('.', ',')}
                </span>
                <span className="font-mono text-xs text-[#FF5500]">
                  no Pix (-{PRODUCT.pixDiscountPercent}%)
                </span>
                <span className="text-xs text-zinc-500 line-through tabular-nums">
                  R$ {PRODUCT.originalPrice.toFixed(2).replace('.', ',')}
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                ou R$ {PRODUCT.price.toFixed(2).replace('.', ',')} em até{' '}
                <strong className="text-zinc-200">
                  {PRODUCT.installments.count}x de R${' '}
                  {PRODUCT.installments.value.toFixed(2).replace('.', ',')}
                </strong>{' '}
                sem juros
              </p>
            </div>

            {/* Size Grid 38 - 44 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-zinc-200">
                  Selecionar tamanho (BR)
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  US {selectedSizeObj.us} · {selectedSizeObj.cm} cm
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {PRODUCT.sizes.map((size) => {
                  const isSelected = size.br === selectedSize;
                  return (
                    <button
                      key={size.br}
                      type="button"
                      onClick={() => onSelectSize(size.br)}
                      className={`border py-3 font-mono text-sm font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#FF5500] bg-[#FF5500] text-white'
                          : 'border-zinc-800 bg-[#111114] text-zinc-300 hover:border-zinc-600'
                      }`}
                    >
                      {size.br}
                    </button>
                  );
                })}
              </div>

              {selectedSizeObj.stock <= 3 ? (
                <p className="font-mono text-xs text-[#FF5500]">
                  Restam apenas {selectedSizeObj.stock}{' '}
                  {selectedSizeObj.stock === 1 ? 'unidade' : 'unidades'} no tamanho{' '}
                  {selectedSizeObj.br}.
                </p>
              ) : (
                <p className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <Check className="h-3.5 w-3.5 text-zinc-300" />
                  <span>Em estoque para envio imediato (Tam {selectedSizeObj.br}).</span>
                </p>
              )}
            </div>

            {/* CEP Shipping */}
            <div className="space-y-2.5">
              <label
                htmlFor="cep-input"
                className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400"
              >
                <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                <span>Consultar prazo de entrega</span>
              </label>

              <form onSubmit={handleCalculateShipping} className="flex gap-2">
                <input
                  id="cep-input"
                  type="text"
                  inputMode="numeric"
                  placeholder="00000-000"
                  value={cep}
                  onChange={handleCepChange}
                  className="flex-1 border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 font-mono text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#FF5500] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={cep.replace(/\D/g, '').length !== 8}
                  className="border border-zinc-700 bg-[#111114] px-4 py-2.5 font-display text-xs font-semibold text-zinc-200 hover:border-zinc-500 disabled:opacity-40 transition-colors"
                >
                  Calcular
                </button>
              </form>

              {shippingResult && (
                <div className="flex items-center justify-between border border-zinc-800 bg-[#111114] px-4 py-2.5 text-xs">
                  <div className="flex items-center gap-2 text-zinc-300">
                    <Truck className="h-4 w-4 text-[#FF5500]" />
                    <span>
                      {shippingResult.region}: {shippingResult.expressDays}
                    </span>
                  </div>
                  <span className="font-mono font-semibold text-zinc-100">
                    {shippingResult.expressPrice}
                  </span>
                </div>
              )}
            </div>

            {/* Buy CTA */}
            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() => onAddToCart(selectedSizeObj.br)}
                className="w-full flex items-center justify-center gap-2.5 bg-[#FF5500] py-4 px-6 font-display text-sm font-bold tracking-wider text-white uppercase hover:bg-[#E04B00] transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Garantir Meu Par — Tam {selectedSizeObj.br}</span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-zinc-500 font-mono">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Produto Original
                </span>
                <span>·</span>
                <span>Troca em 30 dias</span>
                <span>·</span>
                <span>Frete segurado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
