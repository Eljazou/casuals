"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { formatPrice, getProduct } from "@/lib/products";
import { useInView } from "@/lib/hooks";

const ProductCanvas = dynamic(() => import("@/components/three/ProductCanvas"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 animate-pulse bg-ash/40" />,
});

const STEPS = [
  { k: "Shell", t: "Waxed cotton that shrugs off a wet Tuesday in Stoke." },
  { k: "Collar", t: "Stand collar, two-snap tab. Up for the walk to the ground." },
  { k: "Hardware", t: "Stencil-embossed snaps cast with the Kountry badge." },
  { k: "Run", t: "Limited to 250 pieces. Numbered inside the placket." },
];

/** Pinned chapter: the Harrington turns in 3D as you scroll, specs step through alongside. */
export default function Feature3D() {
  const root = useRef<HTMLElement>(null);
  const product = getProduct("away-days-harrington")!;
  const [ci, setCi] = useState(0);
  const [step, setStep] = useState(0);
  const driver = useMemo(() => ({ value: 0 }), []);
  const { ref: stage, seen, visible } = useInView<HTMLDivElement>("300px");
  const c = product.colors[ci];

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => {
          driver.value = s.progress;
          setStep(Math.min(STEPS.length - 1, Math.floor(s.progress * STEPS.length)));
        },
      });
      gsap.from(".f-title", {
        yPercent: 100,
        ease: "expo.out",
        duration: 1.2,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[320vh]">
      <div ref={stage} className="sticky top-0 grid h-svh grid-rows-[1fr_auto] overflow-hidden md:grid-cols-2 md:grid-rows-1">
        <div className="relative order-1 md:order-2">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(176,122,69,0.22),transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="font-display text-[34vw] uppercase leading-none text-bone/[0.04] md:text-[18vw]">WKC</span>
          </div>
          {seen && <ProductCanvas kind={product.kind} color={c.hex} trim={c.trim} driver={driver} active={visible} interactive={false} />}
        </div>

        <div className="relative z-10 order-2 flex flex-col justify-end px-4 pb-8 md:order-1 md:justify-center md:px-8 md:pb-0">
          <p className="label text-leather">(03) The piece</p>
          <h2 className="mt-3 overflow-hidden font-display text-[14vw] uppercase leading-[0.85] md:text-[7vw]">
            <span className="f-title block">Away Days</span>
          </h2>
          <h2 className="overflow-hidden font-serif text-[11vw] italic leading-[0.9] text-leather md:text-[5vw]">
            <span className="f-title block">Harrington</span>
          </h2>

          <div className="mt-6 hidden gap-3 md:mt-10 md:grid">
            {STEPS.map((s, i) => (
              <div key={s.k} className={`flex gap-6 border-t border-line pt-3 transition-all duration-500 ${i === step ? "opacity-100" : "opacity-30"}`}>
                <span className="label w-24 shrink-0 text-mute">
                  {String(i + 1).padStart(2, "0")} {s.k}
                </span>
                <p className="max-w-sm text-sm text-bone/85">{s.t}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-sm text-sm text-bone/80 md:hidden">{STEPS[step].t}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-10">
            <div className="flex gap-2">
              {product.colors.map((col, i) => (
                <button
                  key={col.name}
                  onClick={() => setCi(i)}
                  aria-label={col.name}
                  className={`h-7 w-7 rounded-full border-2 transition-transform ${i === ci ? "scale-110 border-bone" : "border-transparent"}`}
                  style={{ backgroundColor: col.hex }}
                />
              ))}
            </div>
            <Link href={`/product/${product.slug}`} className="label bg-bone px-6 py-3 font-semibold text-ink transition-colors hover:bg-leather" data-cursor="View">
              Shop — {formatPrice(product.price)}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
