"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CartLines, useCartTotals } from "@/components/CartDrawer";
import { formatPrice } from "@/lib/products";
import { useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";

const STEPS = ["Information", "Delivery", "Payment"] as const;
const DELIVERY = [
  { id: "std", label: "Standard", eta: "3–5 working days", price: 0 },
  { id: "exp", label: "Express", eta: "Next working day", price: 12 },
  { id: "match", label: "Matchday collect", eta: "Pick up at the club shop", price: 0 },
];

export default function CheckoutPage() {
  const mounted = useMounted();
  const { count, subtotal, shipping } = useCartTotals();
  const clear = useShop((s) => s.clear);
  const [step, setStep] = useState(0);
  const [delivery, setDelivery] = useState("std");
  const [summary, setSummary] = useState(false);
  const [order, setOrder] = useState<string | null>(null);

  const deliveryCost = DELIVERY.find((d) => d.id === delivery)!.price;
  const total = subtotal + (delivery === "std" ? shipping : deliveryCost);

  if (!mounted) return <div className="h-svh" />;

  if (order)
    return (
      <div className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
        <motion.img src="/brand/mark-light.png" alt="" className="w-40" initial={{ scale: 0.6, rotate: -10, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
        <p className="label mt-10 text-leather">Order {order}</p>
        <h1 className="mt-3 font-display text-6xl uppercase md:text-8xl">You&apos;re on the coach.</h1>
        <p className="mt-4 max-w-md text-bone/70">This is a demo checkout — nothing was charged. A confirmation would land in your inbox here.</p>
        <Link href="/shop" className="label mt-10 border border-bone px-8 py-4 hover:bg-bone hover:text-ink">
          Keep shopping
        </Link>
      </div>
    );

  if (count === 0)
    return (
      <div className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-6xl uppercase text-mute md:text-8xl">Your bag is empty</h1>
        <Link href="/shop" className="label mt-10 border border-bone px-8 py-4 hover:bg-bone hover:text-ink">
          Shop the drop
        </Link>
      </div>
    );

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < STEPS.length - 1) setStep(step + 1);
    else {
      setOrder(`WKC-${Math.floor(100000 + Math.random() * 899999)}`);
      clear();
    }
  };

  const Summary = (
    <div>
      <CartLines compact />
      <div className="space-y-2 border-t border-line pt-4 text-sm">
        <Row l="Subtotal" r={formatPrice(subtotal)} />
        <Row l="Delivery" r={delivery === "std" ? (shipping ? formatPrice(shipping) : "Free") : deliveryCost ? formatPrice(deliveryCost) : "Free"} />
        <div className="flex justify-between pt-2 text-lg">
          <span className="font-display uppercase">Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="px-4 pb-24 pt-24 md:px-8 md:pt-32">
      <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
        <div>
          <h1 className="font-display text-6xl uppercase md:text-8xl">Checkout</h1>

          {/* mobile summary toggle */}
          <button onClick={() => setSummary((s) => !s)} className="mt-6 flex w-full items-center justify-between border-y border-line py-4 lg:hidden">
            <span className="label">{summary ? "Hide" : "Show"} order summary ({count})</span>
            <span>{formatPrice(total)}</span>
          </button>
          <AnimatePresence initial={false}>
            {summary && (
              <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden lg:hidden">
                <div className="py-4">{Summary}</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* stepper */}
          <ol className="mt-8 flex gap-2">
            {STEPS.map((s, i) => (
              <li key={s} className="flex-1">
                <button type="button" disabled={i > step} onClick={() => setStep(i)} className="w-full text-left disabled:cursor-default">
                  <span className="block h-0.5 w-full overflow-hidden bg-line">
                    <motion.span className="block h-full bg-leather" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.6 }} />
                  </span>
                  <span className={`label mt-2 block ${i <= step ? "text-bone" : "text-mute"}`}>
                    {i + 1}. {s}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <form onSubmit={next} className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {step === 0 && (
                  <>
                    <Field label="Email" type="email" autoComplete="email" className="sm:col-span-2" />
                    <Field label="First name" autoComplete="given-name" />
                    <Field label="Last name" autoComplete="family-name" />
                    <Field label="Address" autoComplete="street-address" className="sm:col-span-2" />
                    <Field label="City" autoComplete="address-level2" />
                    <Field label="Postcode" autoComplete="postal-code" />
                    <Field label="Phone" type="tel" autoComplete="tel" className="sm:col-span-2" required={false} />
                  </>
                )}
                {step === 1 &&
                  DELIVERY.map((d) => (
                    <label
                      key={d.id}
                      className={`flex cursor-pointer items-center justify-between border p-5 transition-colors sm:col-span-2 ${delivery === d.id ? "border-bone bg-bone/5" : "border-line hover:border-mute"}`}
                    >
                      <span className="flex items-center gap-4">
                        <input type="radio" name="delivery" value={d.id} checked={delivery === d.id} onChange={() => setDelivery(d.id)} className="accent-[var(--color-leather)]" />
                        <span>
                          <span className="block font-display text-xl uppercase">{d.label}</span>
                          <span className="text-sm text-mute">{d.eta}</span>
                        </span>
                      </span>
                      <span>{d.id === "std" ? (shipping ? formatPrice(shipping) : "Free") : d.price ? formatPrice(d.price) : "Free"}</span>
                    </label>
                  ))}
                {step === 2 && (
                  <>
                    <p className="border border-dashed border-leather/60 p-4 text-sm text-bone/80 sm:col-span-2">
                      Demo store — no real payment is taken. Connect Stripe or Shopify checkout here for production.
                    </p>
                    <Field label="Name on card" autoComplete="off" className="sm:col-span-2" required={false} />
                    <Field label="Card number (demo)" inputMode="numeric" autoComplete="off" placeholder="•••• •••• •••• ••••" className="sm:col-span-2" required={false} />
                    <Field label="Expiry" placeholder="MM/YY" autoComplete="off" required={false} />
                    <Field label="CVC" inputMode="numeric" autoComplete="off" required={false} />
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between gap-4">
              {step > 0 ? (
                <button type="button" onClick={() => setStep(step - 1)} className="label text-mute hover:text-bone">
                  ← Back
                </button>
              ) : (
                <Link href="/shop" className="label text-mute hover:text-bone">
                  ← Continue shopping
                </Link>
              )}
              <motion.button whileTap={{ scale: 0.97 }} className="label bg-bone px-8 py-4 font-semibold text-ink transition-colors hover:bg-leather">
                {step < STEPS.length - 1 ? `Continue to ${STEPS[step + 1].toLowerCase()}` : `Place order — ${formatPrice(total)}`}
              </motion.button>
            </div>
          </form>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-28 border border-line bg-coal p-6">
            <p className="label mb-2 text-mute">Order summary</p>
            {Summary}
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ l, r }: { l: string; r: string }) {
  return (
    <div className="flex justify-between text-mute">
      <span>{l}</span>
      <span>{r}</span>
    </div>
  );
}

function Field({ label, className = "", required = true, ...rest }: { label: string; className?: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block ${className}`}>
      <span className="label text-mute">{label}</span>
      <input
        required={required}
        {...rest}
        className="mt-2 w-full border-b border-line bg-transparent py-3 text-bone placeholder:text-mute/60 focus:border-bone focus:outline-none"
      />
    </label>
  );
}
