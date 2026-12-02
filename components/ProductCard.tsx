"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { formatPrice, type Product } from "@/lib/products";
import { useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import GarmentArt from "./GarmentArt";
import { HeartIcon } from "./Header";

/** Interactive card: pointer-driven 3D tilt, colour swatch preview, quick-add sizes, wishlist. */
export default function ProductCard({ p, index = 0, large = false }: { p: Product; index?: number; large?: boolean }) {
  const [ci, setCi] = useState(0);
  const [hover, setHover] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  const wished = useShop((s) => s.wishlist.includes(p.slug));
  const toggleWish = useShop((s) => s.toggleWish);
  const add = useShop((s) => s.add);
  const c = p.colors[ci];

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !card.current || !art.current) return;
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    art.current.style.transform = `translate3d(${x * 18}px, ${y * 18}px, 40px) scale(1.04)`;
  };
  const onLeave = () => {
    setHover(false);
    if (card.current) card.current.style.transform = "";
    if (art.current) art.current.style.transform = "";
  };

  return (
    <div
      ref={card}
      className="group relative transition-transform duration-500 ease-out will-change-transform [transform-style:preserve-3d]"
      onPointerEnter={() => setHover(true)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <Link href={`/product/${p.slug}`} data-cursor="View" className="block">
        <div className={`relative overflow-hidden bg-ash ${large ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
          <motion.div
            className="absolute inset-0"
            animate={{ backgroundColor: c.hex }}
            transition={{ duration: 0.6 }}
            style={{ opacity: 0.18 }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(236,230,218,0.10),transparent_60%)]" />
          <span className="label absolute left-3 top-3 z-10 text-bone/60">{String(index + 1).padStart(2, "0")}</span>
          <div className="absolute right-3 top-3 z-10 flex flex-col items-end gap-1">
            {p.isNew && <span className="label bg-bone px-2 py-1 text-[9px] font-semibold text-ink">New</span>}
            {p.limited && <span className="label bg-claret px-2 py-1 text-[9px] font-semibold text-bone">Limited</span>}
          </div>
          <div ref={art} className="absolute inset-0 flex items-center justify-center p-[12%] transition-transform duration-500 ease-out">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={c.hex}
                className="h-full w-full"
                initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.04, rotate: 3 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <GarmentArt kind={p.kind} color={c.hex} trim={c.trim} className="h-full w-full drop-shadow-[0_30px_30px_rgba(0,0,0,0.45)]" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* quick add */}
          <AnimatePresence>
            {hover && (
              <motion.div
                className="absolute inset-x-3 bottom-3 z-10 hidden flex-wrap gap-1 bg-ink/85 p-2 backdrop-blur md:flex"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <span className="label w-full pb-1 text-[9px] text-mute">Quick add</span>
                {p.sizes.map((s) => (
                  <button
                    key={s}
                    className="label min-w-9 flex-1 border border-line py-1.5 text-[10px] hover:border-bone hover:bg-bone hover:text-ink"
                    onClick={(e) => {
                      e.preventDefault();
                      add({ slug: p.slug, color: c.name, size: s });
                    }}
                  >
                    {s}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Link>

      <button
        onClick={() => toggleWish(p.slug)}
        className="absolute left-3 top-9 z-20 p-1 text-bone/80 hover:text-leather"
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
      >
        <motion.span className="block" animate={{ scale: mounted && wished ? [1, 1.35, 1] : 1 }} transition={{ duration: 0.35 }}>
          <HeartIcon filled={mounted && wished} />
        </motion.span>
      </button>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <Link href={`/product/${p.slug}`} className={`font-display uppercase leading-tight hover:text-leather ${large ? "text-2xl md:text-3xl" : "text-xl"}`}>
            {p.name}
          </Link>
          <p className="label mt-1 text-mute">{p.category}</p>
        </div>
        <span className="shrink-0 pt-1 text-sm">{formatPrice(p.price)}</span>
      </div>
      <div className="mt-2 flex gap-1.5">
        {p.colors.map((col, i) => (
          <button
            key={col.name}
            onClick={() => setCi(i)}
            onPointerEnter={() => setCi(i)}
            aria-label={col.name}
            title={col.name}
            className={`h-4 w-4 rounded-full border transition-transform ${i === ci ? "scale-110 border-bone" : "border-line"}`}
            style={{ backgroundColor: col.hex }}
          />
        ))}
      </div>
    </div>
  );
}
