"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { categories, products } from "@/lib/products";
import GarmentArt from "@/components/GarmentArt";

/** Big type index — hovering a row floats the category's hero piece next to the cursor. */
export default function Categories() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".cat-row", {
        yPercent: 60,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    },
    { scope: root },
  );

  const move = (e: React.PointerEvent) => {
    if (!preview.current || !root.current) return;
    const r = root.current.getBoundingClientRect();
    gsap.to(preview.current, { x: e.clientX - r.left, y: e.clientY - r.top, duration: 0.6, ease: "power3.out" });
  };

  return (
    <section ref={root} className="relative px-4 py-28 md:px-8 md:py-40" onPointerMove={move} onPointerLeave={() => setActive(null)}>
      <p className="label mb-8 text-leather">(05) Shop by category</p>
      <ul>
        {categories.map((cat, i) => {
          const count = products.filter((p) => p.category === cat).length;
          return (
            <li key={cat} className="cat-row border-t border-line last:border-b" onPointerEnter={() => setActive(i)}>
              <Link href={`/shop?category=${encodeURIComponent(cat)}`} className="group flex items-baseline justify-between py-4 md:py-6" data-cursor="Explore">
                <span className="font-display text-[13vw] uppercase leading-none transition-[color,transform] duration-500 ease-[var(--ease-expo)] group-hover:translate-x-4 group-hover:text-leather md:text-[7vw]">
                  {cat}
                </span>
                <span className="label text-mute">({String(count).padStart(2, "0")})</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div ref={preview} className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block">
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key={active}
              className="-ml-36 -mt-44 h-72 w-72"
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 8 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {(() => {
                const p = products.find((x) => x.category === categories[active])!;
                const c = p.colors[0];
                return <GarmentArt kind={p.kind} color={c.hex} trim={c.trim} className="h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.7)]" />;
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
