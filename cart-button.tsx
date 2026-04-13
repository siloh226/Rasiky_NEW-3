'use client';

import { useCartStore } from '@/lib/store';
import { ShoppingCart } from 'lucide-react';

export function CartButton() {
  const { items, toggleCart } = useCartStore();

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <button
      onClick={toggleCart}
      className="relative p-2.5 flex items-center justify-center text-foreground/70 hover:text-primary transition-colors rounded-full hover:bg-white/60"
      aria-label="Open cart"
    >
      <ShoppingCart className="w-5 h-5" />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold min-w-4 h-4 px-1 flex items-center justify-center rounded-full border border-white">
          {itemCount}
        </span>
      )}
    </button>
  );
}
