"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { allColors, allSizes, categories, formatPrice, products, type Category } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { getLenis } from "@/components/SmoothScroll";

type Sort = "featured" | "new" | "price-asc" | "price-desc";
const SORTS: { v: Sort; l: string }[] = [
  { v: "featured", l: "Featured" },
  { v: "new", l: "Newest" },
  { v: "price-asc", l: "Price: low → high" },
  { v: "price-desc", l: "Price: high → low" },
];
const MAX = Math.max(...products.map((p) => p.price));

export default function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const initialCat = params.get("category") as Category | null;

  const [cats, setCats] = useState<Category[]>(initialCat && categories.includes(initialCat) ? [initialCat] : []);
  const [colors, setColors] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(MAX);
  const [onlyNew, setOnlyNew] = useState(false);
  const [sort, setSort] = useState<Sort>("featured");
  const [panel, setPanel] = useState(false);

  useEffect(() => {
    const c = params.get("category") as Category | null;
    setCats(c && categories.includes(c) ? [c] : []);
  }, [params]);

  useEffect(() => {
    const l = getLenis();
    if (panel) l?.stop();
    else l?.start();
  }, [panel]);

  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const list = useMemo(() => {
    const r = products.filter(
      (p) =>
        (!cats.length || cats.includes(p.category)) &&
        (!colors.length || p.colors.some((c) => colors.includes(c.name))) &&
        (!sizes.length || p.sizes.some((s) => sizes.includes(s))) &&
        p.price <= maxPrice &&
        (!onlyNew || p.isNew),
    );
    const s = [...r];
    if (sort === "featured") s.sort((a, b) => b.popularity - a.popularity);
    if (sort === "new") s.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.drop.localeCompare(a.drop));
    if (sort === "price-asc") s.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") s.sort((a, b) => b.price - a.price);
    return s;
  }, [cats, colors, sizes, maxPrice, onlyNew, sort]);

  const activeCount = cats.length + colors.length + sizes.length + (maxPrice < MAX ? 1 : 0) + (onlyNew ? 1 : 0);
  const reset = () => {
    setCats([]);
    setColors([]);
    setSizes([]);
    setMaxPrice(MAX);
    setOnlyNew(false);
    router.replace("/shop", { scroll: false });
  };

  const Filters = (
    <div className="space-y-8">
      <Group title="Category">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Chip key={c} on={cats.includes(c)} onClick={() => setCats(toggle(cats, c))}>
              {c}
            </Chip>
          ))}
        </div>
      </Group>
      <Group title="Colour">
        <div className="flex flex-wrap gap-2">
          {allColors.map((c) => (
            <button
              key={c.name}
              onClick={() => setColors(toggle(colors, c.name))}
              className={`flex items-center gap-2 border px-2 py-1.5 text-xs transition-colors ${colors.includes(c.name) ? "border-bone bg-bone/10" : "border-line hover:border-mute"}`}
            >
              <span className="h-3 w-3 rounded-full border border-line" style={{ backgroundColor: c.hex }} />
              {c.name}
            </button>
          ))}
        </div>
      </Group>
      <Group title="Size">
        <div className="grid grid-cols-4 gap-2">
          {allSizes.map((s) => (
            <Chip key={s} on={sizes.includes(s)} onClick={() => setSizes(toggle(sizes, s))}>
              {s}
            </Chip>
          ))}
        </div>
      </Group>
      <Group title={`Max price — ${formatPrice(maxPrice)}`}>
        <input type="range" min={40} max={MAX} step={5} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="w-full" aria-label="Maximum price" />
      </Group>
      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} className="h-4 w-4 accent-[var(--color-leather)]" />
        New arrivals only
      </label>
      {activeCount > 0 && (
        <button onClick={reset} className="label text-leather hover:text-bone">
          Clear all ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="px-4 pb-24 pt-28 md:px-8 md:pt-36">
      <header className="mb-10 flex flex-col justify-between gap-6 border-b border-line pb-8 md:flex-row md:items-end">
        <div className="overflow-hidden">
          <motion.h1
            className="stencil font-display text-[20vw] uppercase leading-[0.82] md:text-[10vw]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          >
            {cats.length === 1 ? cats[0] : "The Shop"}
          </motion.h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="label text-mute">{list.length} pieces</span>
          <button onClick={() => setPanel(true)} className="label border border-line px-4 py-2.5 hover:border-bone md:hidden">
            Filter {activeCount ? `(${activeCount})` : ""}
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="label border border-line bg-ink px-3 py-2.5 text-bone focus:border-bone focus:outline-none" aria-label="Sort by">
            {SORTS.map((s) => (
              <option key={s.v} value={s.v}>
                {s.l}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="grid gap-10 md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr]">
        <aside className="hidden md:block">
          <div className="sticky top-28">{Filters}</div>
        </aside>

        <motion.div layout className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard p={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
          {list.length === 0 && (
            <div className="col-span-full py-24 text-center">
              <p className="font-display text-5xl uppercase text-mute">Nothing on the pitch</p>
              <button onClick={reset} className="label mt-6 border border-bone px-6 py-3 hover:bg-bone hover:text-ink">
                Reset filters
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {panel && (
          <>
            <motion.div className="fixed inset-0 z-[55] bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPanel(false)} />
            <motion.div
              className="fixed inset-x-0 bottom-0 z-[56] max-h-[85svh] overflow-y-auto rounded-t-2xl bg-coal px-5 pb-8 pt-4"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              data-lenis-prevent
            >
              <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-line" />
              <div className="mb-6 flex items-center justify-between">
                <p className="font-display text-3xl uppercase">Filter</p>
                <button className="label" onClick={() => setPanel(false)}>
                  Done
                </button>
              </div>
              {Filters}
              <button onClick={() => setPanel(false)} className="label mt-8 w-full bg-bone py-4 font-semibold text-ink">
                Show {list.length} pieces
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="label mb-3 text-mute">{title}</p>
      {children}
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`label border px-3 py-2 text-[10px] transition-colors ${on ? "border-bone bg-bone text-ink" : "border-line hover:border-mute"}`}>
      {children}
    </button>
  );
}
