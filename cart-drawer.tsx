'use client';

import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store';

export default function CartDrawer() {
  const { items, isOpen, toggleCart, updateQuantity, removeItem, getCartTotal } = useCartStore();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/45 backdrop-blur-sm z-50" onClick={toggleCart} />

      <aside className="fixed top-0 right-0 h-full w-full sm:w-[430px] bg-background border-l border-border z-50 flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border bg-white/70">
          <h2 className="text-xl font-heading flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            Cart
          </h2>
          <button onClick={toggleCart} className="text-foreground/60 hover:text-foreground transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[radial-gradient(circle_at_80%_20%,rgba(168,181,162,0.14),transparent_40%)]">
          {items.length === 0 ? (
            <div className="text-center text-muted-foreground mt-20">
              <ShoppingBag className="w-14 h-14 mx-auto mb-4 opacity-30" />
              <p>Your cart is empty.</p>
            </div>
          ) : (
            items.map((item) => (
              <article key={item.id} className="flex gap-4 bg-white border border-border/60 p-4 rounded-2xl shadow-sm">
                <div className="w-20 h-20 bg-secondary/20 rounded-xl overflow-hidden shrink-0 border border-border/30">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold line-clamp-2 leading-snug">{item.name}</h3>
                  <p className="text-primary font-bold mt-1 text-sm">R {item.price.toFixed(2)}</p>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center bg-background rounded-lg border border-border">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 text-foreground/60 hover:text-foreground hover:bg-secondary/30 rounded-l-lg transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 text-foreground/60 hover:text-foreground hover:bg-secondary/30 rounded-r-lg transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-foreground/40 hover:text-red-500 transition-colors p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-border bg-white/80">
            <div className="flex justify-between items-center mb-5">
              <span className="text-muted-foreground font-medium">Subtotal</span>
              <span className="text-2xl font-black">R {getCartTotal().toFixed(2)}</span>
            </div>
            <a
              href="/checkout"
              onClick={toggleCart}
              className="w-full inline-flex items-center justify-center gap-2 bg-foreground hover:bg-primary text-white font-bold py-4 rounded-xl transition-colors"
            >
              Go to Checkout <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </aside>
    </>
  );
}
