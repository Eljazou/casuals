"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Infinite marquee whose speed and direction react to scroll velocity. */
export default function Marquee({ text = "Streetwear destination ✦ Urban culture ✦ Est. 2025 ✦" }: { text?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>(".mq-row");
      const tweens = rows.map((row, i) =>
        gsap.to(row, { xPercent: i % 2 ? 0 : -50, startAt: { xPercent: i % 2 ? -50 : 0 }, duration: 28, ease: "none", repeat: -1 }),
      );
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (s) => {
          const v = gsap.utils.clamp(-6, 6, s.getVelocity() / 250);
          tweens.forEach((t) => {
            gsap.to(t, { timeScale: 1 + Math.abs(v), duration: 0.2, overwrite: true });
            gsap.to(t, { timeScale: 1, duration: 1.2, delay: 0.2 });
          });
        },
      });
    },
    { scope: root },
  );

  const chunk = Array.from({ length: 4 }, () => text).join(" ");
  return (
    <div ref={root} className="overflow-hidden border-y border-line py-6 md:py-10" aria-hidden>
      <div className="mq-row flex w-max whitespace-nowrap font-display text-6xl uppercase md:text-9xl">
        <span className="pr-8">{chunk}</span>
        <span className="pr-8">{chunk}</span>
      </div>
      <div className="mq-row stencil flex w-max whitespace-nowrap font-display text-6xl uppercase text-leather md:text-9xl">
        <span className="pr-8">{chunk}</span>
        <span className="pr-8">{chunk}</span>
      </div>
    </div>
  );
}
