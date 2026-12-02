"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { products } from "@/lib/products";
import { useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const mounted = useMounted();
  const wish = useShop((s) => s.wishlist);
  const items = mounted ? products.filter((p) => wish.includes(p.slug)) : [];

  return (
    <div className="min-h-svh px-4 pb-24 pt-28 md:px-8 md:pt-36">
      <h1 className="stencil border-b border-line pb-8 font-display text-[18vw] uppercase leading-[0.82] md:text-[10vw]">Wishlist</h1>
      {mounted && items.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-4xl uppercase text-mute md:text-6xl">Nothing saved yet</p>
          <p className="mt-3 text-bone/60">Tap the heart on any piece to keep it here.</p>
          <Link href="/shop" className="label mt-8 inline-block border border-bone px-6 py-3 hover:bg-bone hover:text-ink">
            Browse the shop
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-6">
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => (
              <motion.div key={p.slug} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}>
                <ProductCard p={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
