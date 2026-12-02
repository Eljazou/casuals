"use client";

import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import type { ThreeElements } from "@react-three/fiber";

/**
 * Procedural vintage 18-panel leather match ball (like the one in the badge).
 * A subdivided cube is spherified; each cube face carries three leather strips,
 * alternating orientation per axis — exactly how the classic ball is stitched.
 * Everything is generated at runtime: no texture or model download.
 */

function leatherCanvas(orientation: "v" | "h", lace = false) {
  const S = 512;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;

  // base leather
  const grad = g.createRadialGradient(S * 0.45, S * 0.4, S * 0.05, S / 2, S / 2, S * 0.75);
  grad.addColorStop(0, "#9a6a3e");
  grad.addColorStop(0.6, "#7a4f2c");
  grad.addColorStop(1, "#4d301a");
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);

  // grain & scuffs
  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * S,
      y = Math.random() * S;
    const a = Math.random() * 0.12;
    g.fillStyle = Math.random() > 0.5 ? `rgba(20,10,4,${a})` : `rgba(230,190,140,${a * 0.6})`;
    g.fillRect(x, y, 1.5, 1.5);
  }
  for (let i = 0; i < 40; i++) {
    g.strokeStyle = `rgba(${Math.random() > 0.6 ? "220,180,130" : "25,12,5"},${0.05 + Math.random() * 0.12})`;
    g.lineWidth = 1 + Math.random() * 3;
    g.beginPath();
    const x = Math.random() * S,
      y = Math.random() * S;
    g.moveTo(x, y);
    g.quadraticCurveTo(x + (Math.random() - 0.5) * 80, y + (Math.random() - 0.5) * 80, x + (Math.random() - 0.5) * 120, y + (Math.random() - 0.5) * 120);
    g.stroke();
  }

  // strips: per-panel patina + seams
  const seam = (pos: number) => {
    g.save();
    if (orientation === "h") {
      g.translate(0, pos);
      g.rotate(0);
    } else {
      g.translate(pos, 0);
      g.rotate(Math.PI / 2);
    }
    const sh = g.createLinearGradient(0, -22, 0, 22);
    sh.addColorStop(0, "rgba(0,0,0,0)");
    sh.addColorStop(0.5, "rgba(18,8,2,0.75)");
    sh.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = sh;
    g.fillRect(0, -22, S, 44);
    g.fillStyle = "rgba(10,4,0,0.95)";
    g.fillRect(0, -2.5, S, 5);
    // stitches
    g.fillStyle = "rgba(210,180,140,0.35)";
    for (let s = 6; s < S; s += 14) {
      g.fillRect(s, -7, 6, 2);
      g.fillRect(s + 7, 5, 6, 2);
    }
    g.restore();
  };
  [0, S / 3, (2 * S) / 3, S].forEach(seam);

  // cube-edge darkening (panel corners get handled most)
  const edge = g.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S * 0.72);
  edge.addColorStop(0, "rgba(0,0,0,0)");
  edge.addColorStop(1, "rgba(15,6,0,0.45)");
  g.fillStyle = edge;
  g.fillRect(0, 0, S, S);

  if (lace) {
    // lace slot + criss-cross lacing on the middle strip
    g.save();
    g.translate(S / 2, S / 2);
    if (orientation === "h") g.rotate(Math.PI / 2);
    g.fillStyle = "rgba(10,4,0,0.9)";
    g.fillRect(-16, -110, 32, 220);
    g.strokeStyle = "#d9c49d";
    g.lineWidth = 7;
    g.lineCap = "round";
    for (let y = -95; y < 95; y += 26) {
      g.beginPath();
      g.moveTo(-30, y);
      g.lineTo(30, y + 13);
      g.stroke();
      g.strokeStyle = "#b9a37d";
      g.beginPath();
      g.moveTo(30, y);
      g.lineTo(-30, y + 13);
      g.stroke();
      g.strokeStyle = "#d9c49d";
    }
    g.restore();
  }
  return c;
}

function makeTexture(canvas: HTMLCanvasElement, color = true) {
  const t = new THREE.CanvasTexture(canvas);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function useFootball() {
  return useMemo(() => {
    const geo = new THREE.BoxGeometry(2, 2, 2, 40, 40, 40);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const nrm = geo.attributes.normal as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).normalize();
      pos.setXYZ(i, v.x, v.y, v.z);
      nrm.setXYZ(i, v.x, v.y, v.z);
    }
    pos.needsUpdate = true;

    const cv = leatherCanvas("v");
    const ch = leatherCanvas("h");
    const cl = leatherCanvas("v", true);
    const mat = (c: HTMLCanvasElement) =>
      new THREE.MeshPhysicalMaterial({
        map: makeTexture(c),
        bumpMap: makeTexture(c, false),
        bumpScale: 2.2,
        roughness: 0.62,
        clearcoat: 0.35,
        clearcoatRoughness: 0.5,
        sheen: 0.4,
        sheenColor: new THREE.Color("#c89a64"),
      });
    // BoxGeometry face order: +x, -x, +y, -y, +z, -z
    const mV = mat(cv);
    const mH = mat(ch);
    const mL = mat(cl);
    const materials = [mL, mV, mV, mV, mH, mH];
    return { geo, materials };
  }, []);
}

const Football = forwardRef<THREE.Mesh, ThreeElements["mesh"]>(function Football(props, ref) {
  const { geo, materials } = useFootball();
  return <mesh ref={ref} geometry={geo} material={materials} castShadow {...props} />;
});

export default Football;
