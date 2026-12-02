import type { GarmentKind } from "./products";

// Garment outlines in a shared coordinate space (y up, roughly x∈[-1.15,1.15], y∈[-1.1,1.4]).
// The same points drive the SVG product art and the extruded 3D models, so 2D and 3D always match.
type Pt = [number, number];

const mirror = (left: Pt[]): Pt[] => {
  const right = left
    .slice(1, -1)
    .reverse()
    .map(([x, y]) => [-x, y] as Pt);
  return [...left, ...right];
};

const TEE: Pt[] = mirror([
  [0, 0.84],
  [-0.14, 0.87],
  [-0.27, 0.98],
  [-0.6, 0.9],
  [-0.86, 0.72],
  [-1.06, 0.46],
  [-0.86, 0.26],
  [-0.63, 0.42],
  [-0.62, -1.02],
  [-0.3, -1.05],
  [0, -1.05],
]);

const LONG = (collar: Pt[]): Pt[] =>
  mirror([
    ...collar,
    [-0.62, 0.92],
    [-0.83, 0.72],
    [-0.97, 0.15],
    [-1.1, -0.62],
    [-1.08, -0.72],
    [-0.86, -0.75],
    [-0.84, -0.66],
    [-0.76, -0.05],
    [-0.63, 0.3],
    [-0.6, -1.0],
    [-0.58, -1.06],
    [-0.3, -1.08],
    [0, -1.08],
  ]);

const HOODIE = LONG([
  [0, 1.36],
  [-0.2, 1.33],
  [-0.33, 1.17],
  [-0.37, 0.99],
]);

const JACKET = LONG([
  [0, 0.9],
  [-0.1, 1.0],
  [-0.24, 1.12],
  [-0.33, 1.0],
]);

const TRACK = LONG([
  [0, 0.94],
  [-0.12, 1.08],
  [-0.27, 1.1],
  [-0.32, 0.99],
]);

export const outlines: Partial<Record<GarmentKind, Pt[]>> = {
  tee: TEE,
  hoodie: HOODIE,
  jacket: JACKET,
  track: TRACK,
};

export const toSvgPath = (pts: Pt[]) =>
  pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(3)} ${(-y).toFixed(3)}`).join(" ") + " Z";

// Bounds used to map the detail texture onto the extruded cap faces.
export const BOUNDS = { x0: -1.3, x1: 1.3, y0: -1.2, y1: 1.5 };
