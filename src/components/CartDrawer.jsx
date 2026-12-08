import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { PRODUCT } from '../data/productData';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [orderCompleted, setOrderCompleted] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const pixTotal = subtotal * (1 - PRODUCT.pixDiscountPercent / 100);

  const handleCheckout = () => {
    setOrderCompleted(true);
    setTimeout(() => {
      onClearCart();
    }, 400);
  };

  const handleClose = () => {
    setOrderCompleted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-zinc-800 bg-[#09090B] shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-5">
          <div>
            <h3 className="font-display text-lg font-bold text-zinc-100">
              Sua Sacola Flagship
            </h3>
            <p className="font-mono text-[11px] text-zinc-400">
              RESERVA PRIORITÁRIA POR 15 MINUTOS
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:text-zinc-100"
            aria-label="Fechar sacola"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {orderCompleted ? (
            <div className="flex h-full flex-col items-center justify-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/40">
                <CheckCircle2 className="h-8 w-8 text-emerald-400" />
              </div>
              <h4 className="font-display text-2xl font-bold text-zinc-100">
                Par Reservado!
              </h4>
              <p className="text-sm text-zinc-400 max-w-xs">
                Seu pedido do <strong className="text-zinc-200">{PRODUCT.name}</strong> foi
                confirmado em ambiente de demonstração.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl bg-[#FF5500] px-6 py-3 font-display text-sm font-bold text-white"
              >
                Voltar à Experiência 3D
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center space-y-3">
              <p className="font-display text-lg font-semibold text-zinc-300">
                Sua sacola está vazia
              </p>
              <p className="text-xs text-zinc-500 max-w-xs">
                Selecione sua numeração no configurador ou na barra inferior para garantir seu par.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.size}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="font-display text-sm font-bold text-zinc-100">
                    {item.name}
                  </p>
                  <p className="text-xs text-zinc-400">{item.edition}</p>
                  <p className="font-mono text-xs text-[#FF5500]">
                    Tamanho {item.size} BR
                  </p>

                  <div className="pt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.size, item.qty - 1)}
                      className="rounded-md border border-zinc-700 p-1 text-zinc-300 hover:border-[#FF5500]"
                      aria-label="Diminuir quantidade"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="font-mono text-xs px-2 text-zinc-100">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.size, item.qty + 1)}
                      className="rounded-md border border-zinc-700 p-1 text-zinc-300 hover:border-[#FF5500]"
                      aria-label="Aumentar quantidade"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between h-full gap-4">
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.size)}
                    className="text-zinc-500 hover:text-red-400 transition-colors"
                    aria-label="Remover item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <p className="font-display text-sm font-bold text-zinc-100">
                    R$ {(item.price * item.qty).toFixed(2).replace('.', ',')}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !orderCompleted && (
          <div className="border-t border-zinc-800 p-6 space-y-4 bg-zinc-950/90">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal (Cartão até 10x)</span>
                <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between text-zinc-100 font-bold">
                <span>Total no Pix (-{PRODUCT.pixDiscountPercent}%)</span>
                <span className="text-[#FF5500]">
                  R$ {pixTotal.toFixed(2).replace('.', ',')}
                </span>
              </div>
              <div className="flex justify-between text-xs text-emerald-400">
                <span>Frete Flagship VIP</span>
                <span>GRÁTIS</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-2xl bg-[#FF5500] py-4 font-display text-sm font-bold text-white shadow-[0_0_24px_rgba(255,85,0,0.4)] hover:bg-[#FF6B1A] transition-all"
            >
              Finalizar Pedido Agora
            </button>

            <p className="flex items-center justify-center gap-1.5 font-mono text-[10px] text-zinc-500">
              <ShieldCheck className="h-3.5 w-3.5" />
              Checkout criptografado • Envio segurado
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
