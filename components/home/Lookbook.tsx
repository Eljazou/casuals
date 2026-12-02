"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import GarmentArt from "@/components/GarmentArt";
import { getProduct } from "@/lib/products";

type Look = {
  no: string;
  where: string;
  slug: string;
  ci: number;
  tone: string;
  span: string;
  caption: string;
};

const LOOKS: Look[] = [
  { no: "01", where: "Coach park, 11:42", slug: "terrace-hoodie", ci: 1, tone: "#25392b", span: "md:col-span-7 aspect-[4/5] md:aspect-[7/6]", caption: "Terrace Hoodie in Pitch Green" },
  { no: "02", where: "Away end, 14:57", slug: "west-stand-track-top", ci: 0, tone: "#1b2233", span: "md:col-span-5 md:mt-40 aspect-[4/5]", caption: "West Stand Track Top" },
  { no: "03", where: "The Railway Arms, 17:10", slug: "kountry-bar-scarf", ci: 0, tone: "#5a1f24", span: "md:col-span-5 aspect-[4/5]", caption: "Kountry Bar Scarf" },
  { no: "04", where: "Platform 2, 18:31", slug: "away-days-harrington", ci: 0, tone: "#6b4a2b", span: "md:col-span-7 md:-mt-24 aspect-[4/5] md:aspect-[7/6]", caption: "Away Days Harrington" },
];

/** Editorial panels with clip-path image reveals and inner parallax. Swap the art for photography in /public/lookbook. */
export default function Lookbook() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".look").forEach((el) => {
        const inner = el.querySelector(".look-inner");
        gsap.fromTo(
          el,
          { clipPath: "inset(18% 12% 18% 12%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", end: "top 35%", scrub: true } },
        );
        gsap.fromTo(inner, { scale: 1.35, yPercent: -8 }, { scale: 1, yPercent: 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from(".lb-head span", {
        yPercent: 110,
        stagger: 0.08,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".lb-head", start: "top 80%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="lookbook" className="px-4 py-32 md:px-8 md:py-44">
      <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className="lb-head font-display text-[16vw] uppercase leading-[0.85] md:text-[9vw]">
          <span className="block overflow-hidden">
            <span className="block">Lookbook</span>
          </span>
          <span className="block overflow-hidden font-serif normal-case italic text-leather">
            <span className="block">— SS26</span>
          </span>
        </h2>
        <p className="max-w-xs text-sm text-bone/70">Shot between the coach park and the last train home. Four looks from Drop 01, worn the way they were meant to be.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        {LOOKS.map((l) => {
          const p = getProduct(l.slug)!;
          const c = p.colors[l.ci];
          return (
            <Link key={l.no} href={`/product/${p.slug}`} className={`group block ${l.span}`} data-cursor="Shop look">
              <div className="look relative h-full w-full overflow-hidden">
                <div className="look-inner absolute inset-0" style={{ background: `radial-gradient(120% 90% at 30% 20%, ${l.tone} 0%, #0c0b0a 75%)` }}>
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.06)_0_1px,transparent_1px_90px)]" />
                  <div className="absolute inset-0 flex items-center justify-center p-[14%] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105">
                    <GarmentArt kind={p.kind} color={c.hex} trim={c.trim} className="h-full w-full drop-shadow-[0_40px_40px_rgba(0,0,0,0.6)]" />
                  </div>
                  <span className="absolute -bottom-6 -left-2 font-display text-[28vw] leading-none text-bone/[0.06] md:text-[16vw]">{l.no}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/80 to-transparent p-4 md:p-6">
                  <div>
                    <p className="label text-mute">Look {l.no} — {l.where}</p>
                    <p className="mt-1 font-display text-2xl uppercase md:text-3xl">{l.caption}</p>
                  </div>
                  <span className="label translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">Shop →</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* the original badge print, as a framed poster */}
      <div className="mt-24 grid items-center gap-10 md:grid-cols-12">
        <div className="look relative overflow-hidden md:col-span-5 md:col-start-2">
          <img src="/brand/logo-original.jpeg" alt="West Kountry Casuals badge print" className="look-inner aspect-square w-full object-cover" loading="lazy" />
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <p className="label text-leather">(04) The badge</p>
          <p className="mt-4 font-display text-5xl uppercase leading-[0.9] md:text-6xl">
            Stencil type. A ball that&apos;s seen <span className="font-serif normal-case italic text-leather">a hundred</span> muddy Saturdays.
          </p>
          <p className="mt-6 max-w-md text-bone/70">Every piece carries it — puff-printed, embroidered or embossed into the hardware. Streetwear destination. Urban culture. Est. 2025.</p>
        </div>
      </div>
    </section>
  );
}
