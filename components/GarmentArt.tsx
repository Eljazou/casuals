import { useId } from "react";
import type { GarmentKind } from "@/lib/products";
import { outlines, toSvgPath } from "@/lib/silhouettes";

export const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
};

/** Flat-lay vector rendering of a product â€” used on cards, cart lines and editorial panels. */
export default function GarmentArt({
  kind,
  color,
  trim,
  className,
  showBadge = true,
}: {
  kind: GarmentKind;
  color: string;
  trim: string;
  className?: string;
  showBadge?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const shade = `shade-${uid}`;
  const logo = isLight(color) ? "/brand/mark-dark.png" : "/brand/mark-light.png";

  const defs = (
    <defs>
      <linearGradient id={shade} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.35" />
      </linearGradient>
    </defs>
  );

  if (kind === "scarf") {
    const bars = [0, 1, 2, 3, 4, 5, 6, 7];
    return (
      <svg viewBox="-1.35 -1.5 2.7 2.7" className={className} aria-hidden>
        {defs}
        <ellipse cx="0" cy="1.08" rx="0.9" ry="0.06" fill="#000" opacity="0.35" />
        <g transform="rotate(-24)">
          {bars.map((i) => (
            <rect key={i} x={-0.24} y={-1.25 + i * 0.3} width={0.48} height={0.3} fill={i % 2 ? trim : color} />
          ))}
          <rect x={-0.24} y={-1.25} width={0.48} height={2.4} fill={`url(#${shade})`} />
          <text x="0" y="-0.02" fill={i2(color, trim)} fontSize="0.13" textAnchor="middle" fontFamily="var(--font-anton)" transform="rotate(90)">
            WEST KOUNTRY
          </text>
          {Array.from({ length: 7 }).map((_, i) => (
            <g key={i}>
              <line x1={-0.2 + i * 0.066} y1={-1.25} x2={-0.2 + i * 0.066} y2={-1.42} stroke={trim} strokeWidth="0.03" />
              <line x1={-0.2 + i * 0.066} y1={1.15} x2={-0.2 + i * 0.066} y2={1.32} stroke={color} strokeWidth="0.03" />
            </g>
          ))}
        </g>
      </svg>
    );
  }

  if (kind === "hat") {
    return (
      <svg viewBox="-1.35 -1.5 2.7 2.7" className={className} aria-hidden>
        {defs}
        <ellipse cx="0" cy="0.72" rx="1.05" ry="0.1" fill="#000" opacity="0.35" />
        <path d="M-1.05 0.42 Q0 0.78 1.05 0.42 L0.62 0.05 Q0 0.2 -0.62 0.05 Z" fill={color} />
        <path d="M-0.62 0.08 Q-0.62 -0.62 0 -0.66 Q0.62 -0.62 0.62 0.08 Q0 0.22 -0.62 0.08 Z" fill={color} />
        <path d="M-0.62 0.08 Q-0.62 -0.62 0 -0.66 Q0.62 -0.62 0.62 0.08 Q0 0.22 -0.62 0.08 Z" fill={`url(#${shade})`} />
        <path d="M-1.05 0.42 Q0 0.78 1.05 0.42 L0.62 0.05 Q0 0.2 -0.62 0.05 Z" fill={`url(#${shade})`} opacity="0.7" />
        <path d="M-0.95 0.42 Q0 0.72 0.95 0.42" stroke={trim} strokeOpacity="0.4" strokeWidth="0.012" strokeDasharray="0.03 0.025" fill="none" />
        <path d="M-0.6 0.0 Q0 0.14 0.6 0.0" stroke={trim} strokeOpacity="0.4" strokeWidth="0.012" strokeDasharray="0.03 0.025" fill="none" />
        <circle cx="-0.38" cy="-0.34" r="0.025" fill={trim} opacity="0.6" />
        <circle cx="0.38" cy="-0.34" r="0.025" fill={trim} opacity="0.6" />
        {showBadge && <image href={logo} x="-0.24" y="-0.38" width="0.48" height="0.4" preserveAspectRatio="xMidYMid meet" opacity="0.9" />}
      </svg>
    );
  }

  const pts = outlines[kind]!;
  const d = toSvgPath(pts);
  const long = kind !== "tee";
  return (
    <svg viewBox="-1.35 -1.5 2.7 2.7" className={className} aria-hidden>
      {defs}
      <ellipse cx="0" cy="1.18" rx="0.85" ry="0.07" fill="#000" opacity="0.4" />
      <path d={d} fill={color} />
      {/* rib hem + cuffs */}
      <rect x="-0.6" y={long ? 0.94 : 0.95} width="1.2" height="0.1" fill="#000" opacity="0.14" />
      {kind === "hoodie" && (
        <>
          <path d="M-0.26 -1.0 Q0 -1.28 0.26 -1.0 Q0.2 -0.86 0 -0.84 Q-0.2 -0.86 -0.26 -1.0 Z" fill="#000" opacity="0.35" />
          <line x1="-0.08" y1="-0.86" x2="-0.1" y2="-0.45" stroke={trim} strokeWidth="0.025" strokeLinecap="round" />
          <line x1="0.08" y1="-0.86" x2="0.1" y2="-0.48" stroke={trim} strokeWidth="0.025" strokeLinecap="round" />
          <path d="M-0.42 0.32 L-0.3 0.0 L0.3 0.0 L0.42 0.32 Z" fill="#000" opacity="0.12" />
        </>
      )}
      {(kind === "jacket" || kind === "track") && (
        <>
          <line x1="0" y1={kind === "jacket" ? -0.9 : -0.94} x2="0" y2="1.07" stroke={kind === "track" ? trim : "#000"} strokeOpacity={kind === "track" ? 0.8 : 0.35} strokeWidth="0.022" />
          <path d={kind === "jacket" ? "M-0.24 -1.12 L0 -0.9 L0.24 -1.12" : "M-0.27 -1.1 L0 -0.94 L0.27 -1.1"} fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="0.02" />
        </>
      )}
      {kind === "jacket" && (
        <>
          <line x1="-0.5" y1="0.45" x2="-0.22" y2="0.42" stroke="#000" strokeOpacity="0.3" strokeWidth="0.02" />
          <line x1="0.5" y1="0.45" x2="0.22" y2="0.42" stroke="#000" strokeOpacity="0.3" strokeWidth="0.02" />
        </>
      )}
      {kind === "track" && (
        <>
          <path d="M-0.66 -0.9 L-0.88 -0.7 L-1.05 0.66" stroke={trim} strokeWidth="0.05" fill="none" />
          <path d="M-0.6 -0.86 L-0.8 -0.68 L-0.96 0.68" stroke={trim} strokeWidth="0.025" fill="none" opacity="0.7" />
          <path d="M0.66 -0.9 L0.88 -0.7 L1.05 0.66" stroke={trim} strokeWidth="0.05" fill="none" />
          <path d="M0.6 -0.86 L0.8 -0.68 L0.96 0.68" stroke={trim} strokeWidth="0.025" fill="none" opacity="0.7" />
        </>
      )}
      {kind === "tee" && <path d="M-0.27 -0.98 Q0 -0.74 0.27 -0.98" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="0.04" />}
      <path d={d} fill={`url(#${shade})`} />
      <path d={d} fill="none" stroke={trim} strokeOpacity="0.18" strokeWidth="0.012" strokeDasharray="0.03 0.025" transform="scale(0.965)" />
      {showBadge && (
        <image
          href={logo}
          x={kind === "tee" ? -0.3 : 0.12}
          y={kind === "tee" ? -0.62 : -0.62}
          width={kind === "tee" ? 0.6 : 0.34}
          height={kind === "tee" ? 0.5 : 0.3}
          preserveAspectRatio="xMidYMid meet"
          opacity="0.92"
        />
      )}
    </svg>
  );
}

function i2(color: string, trim: string) {
  return isLight(color) ? "#16140f" : trim;
}
