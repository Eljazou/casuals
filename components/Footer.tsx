"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const [joined, setJoined] = useState(false);

  useGSAP(
    () => {
      gsap.from(".footer-mark", {
        yPercent: 40,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-ink px-4 pb-8 pt-20 md:px-8">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label text-leather">Join the firm</p>
          <h3 className="mt-3 font-display text-5xl uppercase leading-[0.9] md:text-6xl">
            First on the <span className="font-serif normal-case italic text-leather">terrace</span>, first on the drop.
          </h3>
          <form
            className="mt-8 flex border-b border-bone/40 focus-within:border-bone"
            onSubmit={(e) => {
              e.preventDefault();
              setJoined(true);
            }}
          >
            <input
              type="email"
              required
              placeholder="Email address"
              aria-label="Email address"
              className="w-full bg-transparent py-3 text-bone placeholder:text-mute focus:outline-none"
            />
            <button className="label shrink-0 px-2 text-bone hover:text-leather">{joined ? "You're in ✓" : "Subscribe →"}</button>
          </form>
        </div>
        <div className="grid grid-cols-2 gap-8 md:col-span-6 md:col-start-7 md:grid-cols-3">
          {[
            { t: "Shop", l: [["All", "/shop"], ["Jackets", "/shop?category=Jackets"], ["Hoodies", "/shop?category=Hoodies"], ["Accessories", "/shop?category=Accessories"]] },
            { t: "Help", l: [["Shipping", "/checkout"], ["Returns", "/checkout"], ["Size guide", "/shop"], ["Contact", "/"]] },
            { t: "Follow", l: [["Instagram", "/"], ["TikTok", "/"], ["Journal", "/#lookbook"]] },
          ].map((col) => (
            <div key={col.t}>
              <p className="label text-mute">{col.t}</p>
              <ul className="mt-4 space-y-2">
                {col.l.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-bone/80 transition-colors hover:text-leather">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-mark mt-20 flex justify-center">
        <img src="/brand/logo-light.png" alt="West Kountry Casuals" className="w-full max-w-5xl opacity-95" loading="lazy" />
      </div>
      <div className="label mt-10 flex flex-col justify-between gap-2 text-mute md:flex-row">
        <span>© {new Date().getFullYear()} West Kountry Casuals</span>
        <span>Football first · Labels second · Crew always</span>
      </div>
    </footer>
  );
}
