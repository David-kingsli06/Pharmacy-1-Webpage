"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type CartState = {
  count: number;
  qty: Record<string, number>;
  setQty: (id: string, value: number) => void;
};

const CartContext = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [qty, setQtyState] = useState<Record<string, number>>({});

  const setQty = useCallback((id: string, value: number) => {
    setQtyState((prev) => {
      const next = { ...prev };
      if (value <= 0) delete next[id];
      else next[id] = Math.min(value, 9);
      return next;
    });
  }, []);

  const value = useMemo<CartState>(
    () => ({
      qty,
      setQty,
      count: Object.values(qty).reduce((sum, n) => sum + n, 0),
    }),
    [qty, setQty],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
