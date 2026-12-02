"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=Jackets", label: "Jackets" },
  { href: "/#drop", label: "Drop 01" },
  { href: "/#lookbook", label: "Lookbook" },
];

export default function Header() {
  const mounted = useMounted();
  const cartCount = useShop((s) => s.cart.reduce((n, l) => n + l.qty, 0));
  const wishCount = useShop((s) => s.wishlist.length);
  const setCartOpen = useShop((s) => s.setCartOpen);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 160);
      setScrolled(y > 40);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !menu ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className={`mx-auto flex items-center justify-between px-4 py-3 transition-colors duration-500 md:px-8 md:py-4 ${
            scrolled ? "bg-ink/70 backdrop-blur-md" : "bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-3" aria-label="West Kountry Casuals â€” home">
            <img src="/brand/mark-light.png" alt="West Kountry Casuals" className="h-9 w-auto md:h-11" />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} className="label group relative py-1 text-bone/80 transition-colors hover:text-bone">
                {n.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-leather transition-transform duration-500 ease-[var(--ease-expo)] group-hover:origin-left group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <Link href="/wishlist" className="label relative px-2 py-2 text-bone/80 hover:text-bone" aria-label="Wishlist">
              <HeartIcon />
              {mounted && wishCount > 0 && <Badge n={wishCount} />}
            </Link>
            <button onClick={() => setCartOpen(true)} className="label relative flex items-center gap-2 px-2 py-2 text-bone/80 hover:text-bone" aria-label="Open bag">
              <BagIcon />
              <span className="hidden md:inline">Bag</span>
              {mounted && cartCount > 0 && <Badge n={cartCount} />}
            </button>
            <button className="label ml-1 px-2 py-2 md:hidden" onClick={() => setMenu((m) => !m)} aria-label="Menu" aria-expanded={menu}>
              {menu ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-coal px-4 pb-10 pt-24 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            {[...NAV, { href: "/wishlist", label: "Wishlist" }, { href: "/checkout", label: "Checkout" }].map((n, i) => (
              <motion.div
                key={n.label}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden border-b border-line"
              >
                <Link href={n.href} className="block py-3 font-display text-5xl uppercase leading-none">
                  {n.label}
                </Link>
              </motion.div>
            ))}
            <p className="label mt-8 text-mute">Streetwear destination | Urban culture | Est. 2025</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <motion.span
      key={n}
      initial={{ scale: 0.4 }}
      animate={{ scale: 1 }}
      className="absolute -right-0.5 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-leather px-1 text-[9px] font-bold tracking-normal text-ink"
    >
      {n}
    </motion.span>
  );
}

export function HeartIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}
