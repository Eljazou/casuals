"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useShop } from "@/lib/store";
import { formatPrice, getProduct } from "@/lib/products";
import GarmentArt from "./GarmentArt";
import { getLenis } from "./SmoothScroll";

export function useCartTotals() {
  const cart = useShop((s) => s.cart);
  const subtotal = cart.reduce((n, l) => n + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 150 ? 0 : 8;
  return { cart, subtotal, count, shipping, total: subtotal + shipping };
}

export function CartLines({ compact = false }: { compact?: boolean }) {
  const { cart } = useCartTotals();
  const setQty = useShop((s) => s.setQty);
  const remove = useShop((s) => s.remove);
  return (
    <ul className="divide-y divide-line">
      <AnimatePresence initial={false}>
        {cart.map((l) => {
          const p = getProduct(l.slug);
          if (!p) return null;
          const c = p.colors.find((x) => x.name === l.color) ?? p.colors[0];
          return (
            <motion.li
              key={l.id}
              layout
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, height: 0, x: 30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex gap-4 py-4"
            >
              <div className="flex h-24 w-20 shrink-0 items-center justify-center bg-ash">
                <GarmentArt kind={p.kind} color={c.hex} trim={c.trim} className="h-20 w-20" />
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-2">
                  <Link href={`/product/${p.slug}`} className="font-display text-lg uppercase leading-tight hover:text-leather">
                    {p.name}
                  </Link>
                  <span className="text-sm">{formatPrice(p.price * l.qty)}</span>
                </div>
                <p className="label mt-1 text-mute">
                  {l.color} · {l.size}
                </p>
                {!compact && (
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex items-center border border-line">
                      <button className="px-3 py-1" onClick={() => setQty(l.id, l.qty - 1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span className="w-6 text-center text-sm">{l.qty}</span>
                      <button className="px-3 py-1" onClick={() => setQty(l.id, l.qty + 1)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                    <button className="label text-mute hover:text-bone" onClick={() => remove(l.id)}>
                      Remove
                    </button>
                  </div>
                )}
                {compact && <p className="label mt-auto text-mute">Qty {l.qty}</p>}
              </div>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}

export default function CartDrawer() {
  const open = useShop((s) => s.cartOpen);
  const setOpen = useShop((s) => s.setCartOpen);
  const { count, subtotal, shipping } = useCartTotals();

  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-label="Shopping bag"
            className="fixed inset-y-0 right-0 z-[56] flex w-full max-w-md flex-col bg-coal"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-3xl uppercase">Bag ({count})</h2>
              <button className="label text-mute hover:text-bone" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6">
              {count === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
                  <p className="font-display text-4xl uppercase text-mute">Your bag is empty</p>
                  <Link href="/shop" onClick={() => setOpen(false)} className="label border border-bone px-6 py-3 hover:bg-bone hover:text-ink">
                    Shop the drop
                  </Link>
                </div>
              ) : (
                <CartLines />
              )}
            </div>
            {count > 0 && (
              <div className="border-t border-line px-6 py-5">
                <div className="flex justify-between text-sm text-mute">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                <div className="mt-2 flex justify-between text-lg">
                  <span className="font-display uppercase">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <p className="mt-1 text-xs text-mute">{subtotal < 150 ? `Add ${formatPrice(150 - subtotal)} for free shipping.` : "You've unlocked free shipping."}</p>
                <Link
                  href="/checkout"
                  onClick={() => setOpen(false)}
                  className="label mt-5 block bg-bone py-4 text-center font-semibold text-ink transition-colors hover:bg-leather"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
