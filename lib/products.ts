export type GarmentKind = "tee" | "hoodie" | "jacket" | "track" | "scarf" | "hat";

export type Category = "Tees" | "Hoodies" | "Jackets" | "Track Tops" | "Accessories";

export type Colorway = { name: string; hex: string; trim: string };

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  kind: GarmentKind;
  price: number;
  colors: Colorway[];
  sizes: string[];
  drop: string;
  isNew?: boolean;
  limited?: boolean;
  details: string[];
  /** Optional path to an optimised .glb in /public/models. When set, the viewer loads it instead of the procedural model. */
  model?: string;
  popularity: number;
};

export const CURRENCY = "€";
export const formatPrice = (n: number) => `${CURRENCY}${n.toFixed(0)}`;

const C = {
  ink: { name: "Terrace Black", hex: "#16140f", trim: "#ece6da" },
  bone: { name: "Bone", hex: "#e6dfd0", trim: "#16140f" },
  leather: { name: "Match Ball Tan", hex: "#9b6a3e", trim: "#f0e6d4" },
  pitch: { name: "Pitch Green", hex: "#25392b", trim: "#e6dfd0" },
  navy: { name: "Away Navy", hex: "#1b2233", trim: "#d8c9a8" },
  claret: { name: "Claret", hex: "#5a1f24", trim: "#d9c7a0" },
  stone: { name: "Stone", hex: "#8d877a", trim: "#16140f" },
  rust: { name: "Rust", hex: "#8a3c1e", trim: "#efe4cf" },
};

const APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];

export const products: Product[] = [
  {
    slug: "stencil-heavyweight-tee",
    name: "Stencil Heavyweight Tee",
    tagline: "The badge, worn loud.",
    description:
      "A 280gsm boxy tee cut from garment-dyed cotton jersey. Distressed stencil badge printed across the chest, Est. 2025 tab at the hem.",
    category: "Tees",
    kind: "tee",
    price: 55,
    colors: [C.ink, C.bone, C.leather],
    sizes: APPAREL,
    drop: "Drop 01 — Away Days",
    isNew: true,
    details: ["280gsm organic cotton", "Boxy, dropped shoulder", "Puff-print stencil badge", "Made in Portugal"],
    popularity: 98,
  },
  {
    slug: "match-ball-tee",
    name: "Match Ball Tee",
    tagline: "18 panels. One obsession.",
    description:
      "Vintage leather ball graphic, hand-drawn and screen printed in two tones. Soft washed hand-feel, slightly cropped body.",
    category: "Tees",
    kind: "tee",
    price: 49,
    colors: [C.bone, C.pitch, C.stone],
    sizes: APPAREL,
    drop: "Drop 01 — Away Days",
    details: ["240gsm cotton jersey", "Regular fit", "Two-tone screen print", "Pre-shrunk"],
    popularity: 81,
  },
  {
    slug: "terrace-hoodie",
    name: "Terrace Hoodie",
    tagline: "Built for the 3pm kick-off cold.",
    description:
      "A 450gsm loopback hoodie with double-layer hood, kangaroo pocket and tonal stencil embroidery. Heavy enough for January on the terrace.",
    category: "Hoodies",
    kind: "hoodie",
    price: 120,
    colors: [C.ink, C.pitch, C.claret],
    sizes: APPAREL,
    drop: "Drop 01 — Away Days",
    isNew: true,
    details: ["450gsm loopback cotton", "Double-layer hood", "Tonal embroidery", "Ribbed cuffs & hem"],
    popularity: 95,
  },
  {
    slug: "kountry-zip-hood",
    name: "Kountry Zip Hood",
    tagline: "Zip up. Clock in.",
    description:
      "Full-zip hood in brushed fleece with gunmetal hardware and a back neck stencil print. Relaxed through the body.",
    category: "Hoodies",
    kind: "hoodie",
    price: 130,
    colors: [C.stone, C.navy, C.ink],
    sizes: APPAREL,
    drop: "Drop 02 — Night Match",
    details: ["400gsm brushed fleece", "Gunmetal two-way zip", "Back neck print", "Relaxed fit"],
    popularity: 74,
  },
  {
    slug: "away-days-harrington",
    name: "Away Days Harrington",
    tagline: "The casuals' uniform, rebuilt.",
    description:
      "Classic Harrington silhouette in waxed cotton with a tartan-free plain lining, stand collar and stencil-embossed snap buttons.",
    category: "Jackets",
    kind: "jacket",
    price: 245,
    colors: [C.leather, C.ink, C.pitch],
    sizes: APPAREL,
    drop: "Drop 01 — Away Days",
    limited: true,
    details: ["Waxed cotton shell", "Stand collar", "Embossed snaps", "Limited to 250 pieces"],
    popularity: 99,
  },
  {
    slug: "floodlight-overshirt",
    name: "Floodlight Overshirt",
    tagline: "Heavy twill, light touch.",
    description:
      "A boxy overshirt in 12oz cotton twill with chest pocket, tonal stitching and woven badge on the sleeve.",
    category: "Jackets",
    kind: "jacket",
    price: 165,
    colors: [C.navy, C.stone, C.rust],
    sizes: APPAREL,
    drop: "Drop 02 — Night Match",
    isNew: true,
    details: ["12oz cotton twill", "Boxy fit", "Woven sleeve badge", "Horn-effect buttons"],
    popularity: 77,
  },
  {
    slug: "west-stand-track-top",
    name: "West Stand Track Top",
    tagline: "Stripes from the archive.",
    description:
      "Retro tricot track top with contrast sleeve stripes, funnel collar and embroidered Kountry badge. Pairs with absolutely nothing but confidence.",
    category: "Track Tops",
    kind: "track",
    price: 110,
    colors: [C.navy, C.claret, C.pitch],
    sizes: APPAREL,
    drop: "Drop 01 — Away Days",
    details: ["Recycled poly tricot", "Contrast sleeve stripes", "Embroidered badge", "Metal zip"],
    popularity: 90,
  },
  {
    slug: "night-match-track-top",
    name: "Night Match Track Top",
    tagline: "Under the lights.",
    description: "Tonal track top with reflective stripe tape for after-dark away days. Slim through the arm, relaxed in the body.",
    category: "Track Tops",
    kind: "track",
    price: 115,
    colors: [C.ink, C.rust],
    sizes: APPAREL,
    drop: "Drop 02 — Night Match",
    isNew: true,
    details: ["Reflective tape", "Funnel collar", "Zip pockets", "Recycled poly"],
    popularity: 70,
  },
  {
    slug: "kountry-bar-scarf",
    name: "Kountry Bar Scarf",
    tagline: "Every terrace needs colours.",
    description: "Heavy jacquard knit bar scarf with woven WEST KOUNTRY CASUALS lettering and knotted tassels.",
    category: "Accessories",
    kind: "scarf",
    price: 45,
    colors: [C.claret, C.pitch, C.navy],
    sizes: ["One size"],
    drop: "Drop 01 — Away Days",
    details: ["Acrylic jacquard knit", "Double-faced", "Knotted tassels", "160 × 18 cm"],
    popularity: 85,
  },
  {
    slug: "stencil-bucket-hat",
    name: "Stencil Bucket Hat",
    tagline: "Pulled down low.",
    description: "Washed cotton twill bucket hat with stencil embroidery on the front panel and eyelet vents.",
    category: "Accessories",
    kind: "hat",
    price: 42,
    colors: [C.bone, C.ink, C.leather],
    sizes: ["S/M", "L/XL"],
    drop: "Drop 02 — Night Match",
    details: ["Washed cotton twill", "Embroidered front", "Eyelet vents", "Unstructured"],
    popularity: 79,
  },
  {
    slug: "est-2025-longsleeve",
    name: "Est. 2025 Hoodie",
    tagline: "Year one. Badge on.",
    description: "Midweight pullover hood with oversized back print of the full West Kountry badge and tagline.",
    category: "Hoodies",
    kind: "hoodie",
    price: 115,
    colors: [C.bone, C.leather],
    sizes: APPAREL,
    drop: "Drop 02 — Night Match",
    details: ["380gsm cotton fleece", "Oversized back print", "Ribbed hem", "Relaxed fit"],
    popularity: 68,
  },
  {
    slug: "casuals-club-tee",
    name: "Casuals Club Tee",
    tagline: "Members only. Everyone's a member.",
    description: "Small chest stencil, big back type. A heavyweight boxy tee for everyday terrace uniform.",
    category: "Tees",
    kind: "tee",
    price: 52,
    colors: [C.claret, C.ink, C.navy],
    sizes: APPAREL,
    drop: "Drop 02 — Night Match",
    details: ["260gsm cotton", "Boxy fit", "Back print", "Garment dyed"],
    popularity: 72,
  },
];

export const categories: Category[] = ["Tees", "Hoodies", "Jackets", "Track Tops", "Accessories"];

export const allColors = Array.from(
  new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values(),
);

export const allSizes = ["XS", "S", "M", "L", "XL", "XXL", "One size"];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
