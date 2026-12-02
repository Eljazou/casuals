"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const TEXT =
  "Born on the terraces. Raised on away days. West Kountry Casuals is a love letter to the clobber, the ground and the crew — heavyweight cotton, worn-in leather and badges stitched with intent.";
const ACCENT = new Set(["terraces.", "away", "days.", "intent."]);

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".m-word",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: { trigger: ".m-text", start: "top 80%", end: "bottom 55%", scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "0");
        gsap.to(el, { yPercent: speed * -60, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden px-4 py-32 md:px-8 md:py-48">
      <div className="pointer-events-none absolute -right-10 top-10 select-none font-display text-[40vw] leading-none text-bone/[0.03] md:text-[28vw]" data-speed="1.2" aria-hidden>
        25
      </div>
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3" data-speed="0.4">
          <p className="label text-leather">(01) Manifesto</p>
          <p className="label mt-3 max-w-[14rem] leading-relaxed text-mute">A casuals label from the West Kountry. Football first. Labels second. Crew always.</p>
        </div>
        <p className="m-text font-display text-[9.5vw] uppercase leading-[0.95] md:col-span-9 md:text-[5.2vw]">
          {TEXT.split(" ").map((w, i) => (
            <span key={i} className={`m-word inline-block pr-[0.25em] ${ACCENT.has(w) ? "font-serif normal-case italic text-leather" : ""}`}>
              {w}
            </span>
          ))}
        </p>
      </div>
      <div className="mt-20 grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-4">
        {[
          ["450", "gsm loopback fleece"],
          ["18", "panels on the match ball"],
          ["250", "pieces per limited run"],
          ["2025", "year one, badge on"],
        ].map(([n, l], i) => (
          <div key={l} data-speed={String(0.15 * (i + 1))}>
            <p className="font-display text-5xl md:text-7xl">{n}</p>
            <p className="label mt-2 text-mute">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
