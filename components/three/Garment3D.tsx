"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Decal, Gltf, useTexture } from "@react-three/drei";
import type { GarmentKind } from "@/lib/products";
import { BOUNDS, outlines } from "@/lib/silhouettes";
import { isLight } from "@/components/GarmentArt";

const DEPTH = 0.16;
const BEVEL_T = 0.13;
const FRONT_Z = DEPTH / 2 + BEVEL_T;

/** Knit texture + construction details (seams, hood, zip, stripes) drawn in garment space. */
function detailCanvas(kind: GarmentKind, color: string, trim: string) {
  const S = 1024;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  const W = BOUNDS.x1 - BOUNDS.x0,
    H = BOUNDS.y1 - BOUNDS.y0;
  g.fillStyle = color;
  g.fillRect(0, 0, S, S);

  // knit / twill grain
  const light = isLight(color);
  for (let y = 0; y < S; y += 3) {
    g.fillStyle = `rgba(${light ? "0,0,0" : "255,255,255"},${0.025 + Math.random() * 0.02})`;
    g.fillRect(0, y, S, 1);
  }
  for (let i = 0; i < 26000; i++) {
    g.fillStyle = `rgba(${Math.random() > 0.5 ? "0,0,0" : "255,255,255"},${Math.random() * 0.06})`;
    g.fillRect(Math.random() * S, Math.random() * S, 2, 2);
  }

  // switch to svg-style garment coords (x right, y down, origin at garment centre)
  g.setTransform(S / W, 0, 0, S / H, (-BOUNDS.x0 / W) * S, (BOUNDS.y1 / H) * S);
  const stroke = (d: string, col: string, w: number, a = 1, dash?: number[]) => {
    g.save();
    g.globalAlpha = a;
    g.strokeStyle = col;
    g.lineWidth = w;
    g.lineCap = "round";
    if (dash) g.setLineDash(dash);
    g.stroke(new Path2D(d));
    g.restore();
  };
  const fill = (d: string, col: string, a = 1) => {
    g.save();
    g.globalAlpha = a;
    g.fillStyle = col;
    g.fill(new Path2D(d));
    g.restore();
  };

  // hem rib
  fill("M-0.62 0.93 L0.62 0.93 L0.62 1.1 L-0.62 1.1 Z", "#000", 0.16);
  for (let x = -0.6; x < 0.62; x += 0.03) stroke(`M${x} 0.94 L${x} 1.08`, "#000", 0.008, 0.2);

  if (kind === "tee") stroke("M-0.27 -0.98 Q0 -0.74 0.27 -0.98", "#000", 0.045, 0.32);
  if (kind === "hoodie") {
    fill("M-0.26 -1.0 Q0 -1.28 0.26 -1.0 Q0.2 -0.86 0 -0.84 Q-0.2 -0.86 -0.26 -1.0 Z", "#000", 0.45);
    stroke("M-0.08 -0.86 L-0.1 -0.45", trim, 0.028);
    stroke("M0.08 -0.86 L0.1 -0.48", trim, 0.028);
    fill("M-0.42 0.32 L-0.3 0.0 L0.3 0.0 L0.42 0.32 Z", "#000", 0.13);
    stroke("M-0.42 0.32 L-0.3 0.0 L0.3 0.0 L0.42 0.32", trim, 0.008, 0.25, [0.02, 0.015]);
  }
  if (kind === "jacket" || kind === "track") {
    stroke("M0 -0.92 L0 1.08", kind === "track" ? trim : "#000", 0.025, kind === "track" ? 0.85 : 0.4);
    stroke(kind === "jacket" ? "M-0.24 -1.12 L0 -0.9 L0.24 -1.12" : "M-0.27 -1.1 L0 -0.94 L0.27 -1.1", "#000", 0.022, 0.35);
  }
  if (kind === "jacket") {
    stroke("M-0.5 0.45 L-0.22 0.42", "#000", 0.022, 0.35);
    stroke("M0.5 0.45 L0.22 0.42", "#000", 0.022, 0.35);
    for (const y of [-0.6, -0.2, 0.2, 0.6]) {
      g.save();
      g.globalAlpha = 0.6;
      g.fillStyle = "#1a1714";
      g.beginPath();
      g.arc(0.05, y, 0.022, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
  }
  if (kind === "track") {
    stroke("M-0.66 -0.9 L-0.88 -0.7 L-1.05 0.66", trim, 0.055);
    stroke("M-0.6 -0.86 L-0.8 -0.68 L-0.96 0.68", trim, 0.025, 0.7);
    stroke("M0.66 -0.9 L0.88 -0.7 L1.05 0.66", trim, 0.055);
    stroke("M0.6 -0.86 L0.8 -0.68 L0.96 0.68", trim, 0.025, 0.7);
  }
  // shoulder seams + top stitching
  stroke("M-0.27 -0.98 L-0.6 -0.9", "#000", 0.01, 0.25, [0.02, 0.014]);
  stroke("M0.27 -0.98 L0.6 -0.9", "#000", 0.01, 0.25, [0.02, 0.014]);
  return c;
}

function useCanvasTexture(make: () => HTMLCanvasElement, deps: unknown[], setup?: (t: THREE.Texture) => void) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const tex = useMemo(() => {
    const t = new THREE.CanvasTexture(make());
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    setup?.(t);
    return t;
  }, deps);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

function Extruded({ kind, color, trim }: { kind: GarmentKind; color: string; trim: string }) {
  const geometry = useMemo(() => {
    const pts = outlines[kind]!;
    const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: BEVEL_T,
      bevelSize: 0.06,
      bevelSegments: 10,
      curveSegments: 6,
    });
    geo.translate(0, 0, -DEPTH / 2);
    geo.computeVertexNormals();
    return geo;
  }, [kind]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const W = BOUNDS.x1 - BOUNDS.x0,
    H = BOUNDS.y1 - BOUNDS.y0;
  const map = useCanvasTexture(() => detailCanvas(kind, color, trim), [kind, color, trim], (t) => {
    t.repeat.set(1 / W, 1 / H);
    t.offset.set(-BOUNDS.x0 / W, -BOUNDS.y0 / H);
  });

  const logoLight = useTexture("/brand/mark-light.png");
  logoLight.colorSpace = THREE.SRGBColorSpace;
  const img = logoLight.image as { width: number; height: number } | undefined;
  const aspect = img ? img.width / img.height : 1.15;
  const logoTint = isLight(color) ? "#1a1714" : trim;

  const tee = kind === "tee";
  const fw = tee ? 0.6 : 0.32;
  const front: [number, number, number] = tee ? [0, 0.38, FRONT_Z + 0.003] : [0.29, 0.47, FRONT_Z + 0.003];

  return (
    <group>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial attach="material-0" map={map} roughness={0.92} sheen={1} sheenRoughness={0.6} sheenColor={trim} />
        <meshPhysicalMaterial attach="material-1" color={color} roughness={0.95} sheen={1} sheenRoughness={0.7} sheenColor={trim} />
      </mesh>
      <mesh position={front}>
        <planeGeometry args={[fw, fw / aspect]} />
        <meshStandardMaterial map={logoLight} color={logoTint} transparent roughness={0.7} polygonOffset polygonOffsetFactor={-2} />
      </mesh>
      <mesh position={[0, 0.15, -FRONT_Z - 0.003]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.0, 1.0 / aspect]} />
        <meshStandardMaterial map={logoLight} color={logoTint} transparent roughness={0.7} polygonOffset polygonOffsetFactor={-2} />
      </mesh>
    </group>
  );
}

function Hat({ color, trim }: { color: string; trim: string }) {
  const geometry = useMemo(() => {
    const profile = [
      [0, 0.62],
      [0.3, 0.62],
      [0.5, 0.585],
      [0.6, 0.47],
      [0.635, 0.12],
      [0.66, 0.02],
      [0.82, -0.08],
      [0.97, -0.19],
      [1.02, -0.24],
      [1.025, -0.27],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const g = new THREE.LatheGeometry(profile, 96);
    g.computeVertexNormals();
    return g;
  }, []);
  const logo = useTexture("/brand/mark-light.png");
  const tint = isLight(color) ? "#1a1714" : trim;
  return (
    <group rotation={[0.25, 0, 0]} position={[0, -0.1, 0]} scale={1.15}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial color={color} roughness={0.95} sheen={1} sheenColor={trim} sheenRoughness={0.6} side={THREE.DoubleSide} />
        <Decal position={[0, 0.33, 0.62]} rotation={[0, 0, 0]} scale={[0.5, 0.42, 0.4]}>
          <meshStandardMaterial map={logo} color={tint} transparent polygonOffset polygonOffsetFactor={-4} roughness={0.8} />
        </Decal>
      </mesh>
      {[-0.38, 0.38].map((x) => (
        <mesh key={x} position={[x, 0.36, Math.sqrt(0.62 * 0.62 - x * x) * 0.98]} rotation={[0, Math.asin(x / 0.62), 0]}>
          <torusGeometry args={[0.022, 0.008, 8, 16]} />
          <meshStandardMaterial color="#b8b2a6" metalness={0.9} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function scarfCanvas(color: string, trim: string) {
  const w = 256,
    h = 1600;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const fringe = 90;
  // bars
  const bars = 8;
  const bh = (h - fringe * 2) / bars;
  for (let i = 0; i < bars; i++) {
    g.fillStyle = i % 2 ? trim : color;
    g.fillRect(0, fringe + i * bh, w, bh);
  }
  // knit rows
  for (let y = fringe; y < h - fringe; y += 4) {
    g.fillStyle = `rgba(0,0,0,${0.06 + Math.random() * 0.04})`;
    g.fillRect(0, y, w, 1.5);
  }
  // lettering, running down the scarf
  g.save();
  g.translate(w / 2, h / 2);
  g.rotate(Math.PI / 2);
  g.font = "bold 92px Anton, Impact, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = isLight(color) ? "#16140f" : "#ece6da";
  g.globalAlpha = 0.9;
  g.fillText("WEST KOUNTRY", 0, 0);
  g.restore();
  // tassels
  for (let x = 8; x < w; x += 18) {
    g.fillStyle = trim;
    g.fillRect(x, 6, 9, fringe);
    g.fillStyle = color;
    g.fillRect(x, h - fringe, 9, fringe - 6);
  }
  return c;
}

function Scarf({ color, trim }: { color: string; trim: string }) {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.5, 3.4, 8, 160);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i),
        x = p.getX(i);
      p.setZ(i, Math.sin(y * 1.9) * 0.32 + Math.cos(x * 6) * 0.015);
      p.setX(i, x + Math.sin(y * 0.9) * 0.18);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  const map = useCanvasTexture(() => scarfCanvas(color, trim), [color, trim]);
  return (
    <mesh geometry={geometry} rotation={[0, 0, -0.42]} castShadow>
      <meshPhysicalMaterial map={map} side={THREE.DoubleSide} roughness={0.95} sheen={1} sheenColor={trim} alphaTest={0.4} />
    </mesh>
  );
}

export default function Garment3D({
  kind,
  color,
  trim,
  model,
}: {
  kind: GarmentKind;
  color: string;
  trim: string;
  model?: string;
}) {
  if (model) return <Gltf src={model} castShadow receiveShadow />;
  if (kind === "hat") return <Hat color={color} trim={trim} />;
  if (kind === "scarf") return <Scarf color={color} trim={trim} />;
  return <Extruded kind={kind} color={color} trim={trim} />;
}
