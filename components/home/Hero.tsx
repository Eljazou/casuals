"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { heroState } from "@/lib/heroState";
import { useInView } from "@/lib/hooks";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), { ssr: false });

export function SplitChars({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} className="hero-char inline-block will-change-transform" aria-hidden>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { ref: stage, visible } = useInView<HTMLDivElement>("0px");

  useEffect(() => {
    const move = (e: PointerEvent) => {
      heroState.px = (e.clientX / window.innerWidth) * 2 - 1;
      heroState.py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useGSAP(
    () => {
      const intro = gsap.timeline({ delay: 0.85 });
      intro
        .from(".hero-char", { yPercent: 115, duration: 1.3, ease: "expo.out", stagger: 0.03 })
        .from(".hero-fade", { opacity: 0, y: 16, duration: 1, ease: "power3.out", stagger: 0.08 }, "-=0.9");

      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => (heroState.progress = s.progress),
      });

      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1 } })
        .to(".hero-line-1", { xPercent: -28, opacity: 0, ease: "none" }, 0)
        .to(".hero-line-2", { xPercent: 22, opacity: 0, ease: "none" }, 0)
        .to(".hero-line-3", { xPercent: -14, opacity: 0, ease: "none" }, 0.05)
        .to(".hero-meta", { opacity: 0, y: -30, ease: "none" }, 0)
        .fromTo(".hero-statement", { opacity: 0, y: 80 }, { opacity: 1, y: 0, ease: "power2.out" }, 0.4)
        .to(".hero-statement", { opacity: 0, y: -60, ease: "none" }, 0.85)
        .to(".hero-glow", { opacity: 0, ease: "none" }, 0.8)
        .to(".hero-canvas", { opacity: 0, ease: "none", duration: 0.12 }, 0.9);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[260vh]" aria-label="West Kountry Casuals">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden">
        {/* floodlight glow */}
        <div className="hero-glow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,rgba(176,122,69,0.18),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />

        {/* headline (behind the ball, like the badge) */}
        <h1 className="absolute inset-x-0 bottom-[14vh] z-0 px-4 font-display uppercase leading-[0.8] tracking-tight md:bottom-[8vh] md:px-8">
          <span className="hero-line-1 stencil block text-[26vw] md:text-[17vw]">
            <SplitChars text="West" />
          </span>
          <span className="hero-line-2 stencil block text-[19vw] md:text-[17vw]">
            <SplitChars text="Kountry" />
          </span>
          <span className="hero-line-3 block text-[11vw] text-leather md:pl-[0.6vw] md:text-[6.5vw]">
            <SplitChars text="[Casuals]" />
          </span>
        </h1>

        <div className="hero-canvas pointer-events-none absolute inset-0 z-10"><HeroCanvas active={visible} /></div>

        <div className="hero-meta absolute inset-x-0 top-20 z-20 flex justify-between px-4 md:top-28 md:px-8">
          <div className="hero-fade">
            <p className="label text-mute">Drop 01</p>
            <p className="label mt-1">Away Days — available now</p>
          </div>
          <div className="hero-fade hidden text-right md:block">
            <p className="label text-mute">Streetwear destination</p>
            <p className="label mt-1">Urban culture · Est. 2025</p>
          </div>
        </div>

        <div className="hero-statement absolute inset-0 z-20 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_50%_40%_at_50%_50%,rgba(12,11,10,0.55),transparent_75%)] px-6 text-center opacity-0 [text-shadow:0_4px_30px_rgba(0,0,0,0.6)]">
          <p className="label text-leather">Streetwear destination | Urban culture | Est. 2025</p>
          <p className="mt-6 max-w-4xl font-serif text-5xl italic leading-[0.95] md:text-8xl">Born on the terraces. Cut for the streets.</p>
          <Link href="/shop" className="label pointer-events-auto mt-10 border border-bone px-8 py-4 transition-colors hover:bg-bone hover:text-ink" data-cursor="Shop">
            Shop the drop
          </Link>
        </div>

        <div className="hero-meta hero-fade absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
          <span className="label text-[9px] text-mute">Scroll</span>
          <span className="block h-10 w-px overflow-hidden bg-line">
            <span className="block h-1/2 w-px animate-[scrollcue_1.6s_ease-in-out_infinite] bg-bone" />
          </span>
        </div>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
