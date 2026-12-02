"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { formatPrice, getProduct, products } from "@/lib/products";
import { useShop } from "@/lib/store";
import { useInView, useMounted } from "@/lib/hooks";
import { gsap, useGSAP } from "@/lib/gsap";
import ProductCard from "@/components/ProductCard";
import { HeartIcon } from "@/components/Header";

const ProductCanvas = dynamic(() => import("@/components/three/ProductCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="label animate-pulse text-mute">Loading 3D…</span>
    </div>
  ),
});

export default function ProductView({ slug }: { slug: string }) {
  const p = getProduct(slug)!;
  const [ci, setCi] = useState(0);
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [shake, setShake] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const add = useShop((s) => s.add);
  const wished = useShop((s) => s.wishlist.includes(p.slug));
  const toggleWish = useShop((s) => s.toggleWish);
  const mounted = useMounted();
  const root = useRef<HTMLDivElement>(null);
  const { ref: stage, visible } = useInView<HTMLDivElement>("0px");
  const c = p.colors[ci];
  const related = products.filter((x) => x.slug !== p.slug && (x.category === p.category || x.drop === p.drop)).slice(0, 4);

  useGSAP(
    () => {
      gsap.from(".pd-in", { y: 40, opacity: 0, stagger: 0.07, duration: 1, ease: "expo.out", delay: 0.6 });
    },
    { scope: root },
  );

  const onAdd = () => {
    if (!size) {
      setShake((n) => n + 1);
      return;
    }
    add({ slug: p.slug, color: c.name, size });
  };

  const accordion = [
    { t: "Details", b: <ul className="list-disc space-y-1 pl-4">{p.details.map((d) => <li key={d}>{d}</li>)}</ul> },
    { t: "Size & fit", b: <p>True to size with a relaxed, boxy cut. Size down for a closer fit. Model is 185cm wearing M.</p> },
    { t: "Shipping & returns", b: <p>Free shipping over {formatPrice(150)}. Dispatched in 1–2 working days. Free returns within 30 days.</p> },
  ];

  return (
    <div ref={root} className="pt-16 md:pt-0">
      <div className="grid md:grid-cols-[1.25fr_1fr]">
        {/* 3D viewer */}
        <div ref={stage} className="relative h-[62svh] md:sticky md:top-0 md:h-svh" data-cursor="Drag">
          <motion.div className="absolute inset-0" animate={{ backgroundColor: c.hex }} transition={{ duration: 0.8 }} style={{ opacity: 0.2 }} />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(236,230,218,0.12),transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <span className="stencil whitespace-nowrap font-display text-[40vw] uppercase leading-none text-bone/[0.05] md:text-[20vw]">{p.kind}</span>
          </div>
          <ProductCanvas kind={p.kind} color={c.hex} trim={c.trim} model={p.model} active={visible} />
          <p className="label pointer-events-none absolute bottom-4 left-4 text-mute md:bottom-8 md:left-8">↻ Drag to rotate</p>
          <p className="label pointer-events-none absolute bottom-4 right-4 text-mute md:bottom-8 md:right-8">{c.name}</p>
        </div>

        {/* buy box */}
        <div className="px-4 pb-16 pt-8 md:px-10 md:pb-24 md:pt-36">
          <nav className="pd-in label text-mute">
            <Link href="/shop" className="hover:text-bone">
              Shop
            </Link>{" "}
            /{" "}
            <Link href={`/shop?category=${encodeURIComponent(p.category)}`} className="hover:text-bone">
              {p.category}
            </Link>
          </nav>
          <p className="pd-in label mt-6 text-leather">{p.drop}</p>
          <h1 className="pd-in mt-2 font-display text-6xl uppercase leading-[0.88] md:text-7xl">{p.name}</h1>
          <p className="pd-in mt-3 font-serif text-2xl italic text-bone/80">{p.tagline}</p>
          <p className="pd-in mt-6 text-2xl">{formatPrice(p.price)}</p>
          <p className="pd-in mt-6 max-w-md text-bone/70">{p.description}</p>

          <div className="pd-in mt-10">
            <p className="label text-mute">
              Colour — <span className="text-bone">{c.name}</span>
            </p>
            <div className="mt-3 flex gap-3">
              {p.colors.map((col, i) => (
                <button
                  key={col.name}
                  onClick={() => setCi(i)}
                  aria-label={col.name}
                  aria-pressed={i === ci}
                  className={`relative h-11 w-11 rounded-full transition-transform ${i === ci ? "scale-105" : "hover:scale-105"}`}
                  style={{ backgroundColor: col.hex }}
                >
                  {i === ci && <motion.span layoutId="color-ring" className="absolute -inset-1.5 rounded-full border border-bone" />}
                </button>
              ))}
            </div>
          </div>

          <motion.div className="pd-in mt-8" key={shake} animate={shake ? { x: [0, -10, 10, -6, 6, 0] } : {}} transition={{ duration: 0.4 }}>
            <div className="flex justify-between">
              <p className="label text-mute">
                Size {size ? <>— <span className="text-bone">{size}</span></> : shake ? <span className="text-leather">— pick a size</span> : null}
              </p>
              <button className="label text-mute underline underline-offset-4 hover:text-bone">Size guide</button>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                  className={`relative border py-3 text-sm transition-colors ${size === s ? "border-bone text-ink" : "border-line hover:border-mute"}`}
                >
                  {size === s && <motion.span layoutId="size-bg" className="absolute inset-0 bg-bone" transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} />}
                  <span className="relative">{s}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <div className="pd-in sticky bottom-0 z-10 -mx-4 mt-8 flex gap-2 bg-ink/90 px-4 py-3 backdrop-blur md:static md:mx-0 md:bg-transparent md:p-0">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={onAdd}
              className="label flex-1 bg-bone py-4 font-semibold text-ink transition-colors hover:bg-leather"
            >
              Add to bag — {formatPrice(p.price)}
            </motion.button>
            <button
              onClick={() => toggleWish(p.slug)}
              className={`flex w-14 items-center justify-center border transition-colors ${mounted && wished ? "border-leather text-leather" : "border-line hover:border-bone"}`}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            >
              <HeartIcon filled={mounted && wished} />
            </button>
          </div>

          <div className="pd-in mt-10 border-t border-line">
            {accordion.map((a, i) => (
              <div key={a.t} className="border-b border-line">
                <button className="flex w-full items-center justify-between py-4 text-left" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                  <span className="label">{a.t}</span>
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-xl leading-none">
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 text-sm text-bone/70">{a.b}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line px-4 py-20 md:px-8">
          <h2 className="font-display text-5xl uppercase md:text-7xl">
            Complete the <span className="font-serif normal-case italic text-leather">look</span>
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {related.map((r, i) => (
              <ProductCard key={r.slug} p={r} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
