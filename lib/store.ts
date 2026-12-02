"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = { id: string; slug: string; color: string; size: string; qty: number };

type State = {
  cart: CartLine[];
  wishlist: string[];
  cartOpen: boolean;
  add: (line: Omit<CartLine, "id" | "qty">, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  toggleWish: (slug: string) => void;
  setCartOpen: (open: boolean) => void;
};

export const useShop = create<State>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      cartOpen: false,
      add: (line, qty = 1) =>
        set((s) => {
          const id = `${line.slug}__${line.color}__${line.size}`;
          const existing = s.cart.find((l) => l.id === id);
          const cart = existing
            ? s.cart.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l))
            : [...s.cart, { ...line, id, qty }];
          return { cart, cartOpen: true };
        }),
      setQty: (id, qty) =>
        set((s) => ({ cart: qty <= 0 ? s.cart.filter((l) => l.id !== id) : s.cart.map((l) => (l.id === id ? { ...l, qty } : l)) })),
      remove: (id) => set((s) => ({ cart: s.cart.filter((l) => l.id !== id) })),
      clear: () => set({ cart: [] }),
      toggleWish: (slug) =>
        set((s) => ({ wishlist: s.wishlist.includes(slug) ? s.wishlist.filter((w) => w !== slug) : [...s.wishlist, slug] })),
      setCartOpen: (cartOpen) => set({ cartOpen }),
    }),
    { name: "wkc-shop", partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist }) },
  ),
);
