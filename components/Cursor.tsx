"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Custom cursor: a precise dot + a lagging ring. Elements with data-cursor="Label"
 * grow the ring and show the label; links and buttons get a hover state.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState<"idle" | "hover" | "label">("idle");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const withLabel = t?.closest<HTMLElement>("[data-cursor]");
      if (withLabel) {
        setLabel(withLabel.dataset.cursor ?? "");
        setMode("label");
        return;
      }
      if (t?.closest("a, button, input, select, label, [role='button']")) {
        setMode("hover");
        return;
      }
      setMode("idle");
    };
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2 });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, []);

  const size = mode === "label" ? 96 : mode === "hover" ? 56 : 34;

  return (
    <div aria-hidden className={enabled ? "" : "hidden"}>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[80] flex items-center justify-center rounded-full border border-bone/60 transition-[width,height,background-color,border-color] duration-300 ease-out"
        style={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          backgroundColor: mode === "label" ? "var(--color-bone)" : mode === "hover" ? "rgba(236,230,218,0.08)" : "transparent",
          borderColor: mode === "label" ? "transparent" : undefined,
        }}
      >
        <span
          className="label font-semibold text-ink transition-opacity duration-200"
          style={{ opacity: mode === "label" ? 1 : 0, fontSize: 10 }}
        >
          {label}
        </span>
      </div>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[81] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-leather mix-blend-difference"
        style={{ opacity: mode === "label" ? 0 : 1 }}
      />
    </div>
  );
}
