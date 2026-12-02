"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

/** Pinned horizontal-scroll gallery for the current drop. */
export default function DropGallery() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const items = products.filter((p) => p.drop.startsWith("Drop 01"));

  useGSAP(
    () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      gsap.to(".drop-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: true },
      });
      // cards lean into the motion
      gsap.utils.toArray<HTMLElement>(".drop-card").forEach((card) => {
        gsap.fromTo(
          card,
          { rotate: 4, y: 80, opacity: 0.3 },
          {
            rotate: 0,
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 55%", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="drop" className="relative h-svh overflow-hidden bg-coal">
      <div ref={track} className="flex h-full items-center gap-6 pl-4 pr-[10vw] will-change-transform md:gap-10 md:pl-8">
        <div className="flex w-[80vw] shrink-0 flex-col justify-center md:w-[38vw]">
          <p className="label text-leather">(02) Drop 01</p>
          <h2 className="stencil mt-4 font-display text-[22vw] uppercase leading-[0.82] md:text-[10vw]">
            Away
            <br />
            Days
          </h2>
          <p className="mt-6 max-w-sm text-bone/70">
            Seven pieces built for the long coach trip, the early pint and the 3pm kick-off. Heavyweight, hard-wearing, badge-forward.
          </p>
          <p className="label mt-8 text-mute">Scroll →</p>
        </div>
        {items.map((p, i) => (
          <div key={p.slug} className="drop-card w-[72vw] shrink-0 sm:w-[46vw] md:w-[26vw]">
            <ProductCard p={p} index={i} large />
          </div>
        ))}
        <Link
          href="/shop"
          data-cursor="Shop"
          className="group flex aspect-[3/4] w-[72vw] shrink-0 flex-col items-center justify-center border border-line transition-colors hover:bg-bone hover:text-ink sm:w-[46vw] md:w-[26vw]"
        >
          <span className="font-display text-6xl uppercase">All pieces</span>
          <span className="label mt-3 transition-transform group-hover:translate-x-2">View the full catalogue →</span>
        </Link>
      </div>
      <div className="absolute inset-x-4 bottom-6 h-px bg-line md:inset-x-8">
        <div className="drop-progress h-px origin-left scale-x-0 bg-leather" />
      </div>
    </section>
  );
}
