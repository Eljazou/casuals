"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import Garment3D from "./Garment3D";
import Studio from "./Studio";
import type { GarmentKind } from "@/lib/products";

export type ProductCanvasProps = {
  kind: GarmentKind;
  color: string;
  trim: string;
  model?: string;
  /** When provided, rotation is driven externally (e.g. by ScrollTrigger) instead of orbit controls. */
  driver?: { value: number };
  active?: boolean;
  interactive?: boolean;
};

function Driven({ driver, children }: { driver: { value: number }; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!g.current) return;
    const p = driver.value;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, -0.6 + p * Math.PI * 2.2, 0.08);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, Math.sin(p * Math.PI) * 0.25, 0.08);
  });
  return <group ref={g}>{children}</group>;
}

export default function ProductCanvas({ kind, color, trim, model, driver, active = true, interactive = true }: ProductCanvasProps) {
  const body = (
    <group scale={0.86}>
      <Garment3D kind={kind} color={color} trim={trim} model={model} />
    </group>
  );
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      shadows
      camera={{ position: [0, 0.1, 5.4], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, touchAction: interactive ? "pan-y" : "auto" }}
    >
      <Studio />
      <Suspense fallback={null}>
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.5} floatingRange={[-0.06, 0.06]}>
          {driver ? <Driven driver={driver}>{body}</Driven> : body}
        </Float>
      </Suspense>
      <ContactShadows position={[0, -1.55, 0]} opacity={0.6} scale={8} blur={2.4} far={3} />
      {!driver && interactive && (
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={1.4}
          minPolarAngle={Math.PI / 2 - 0.5}
          maxPolarAngle={Math.PI / 2 + 0.3}
          enableDamping
        />
      )}
    </Canvas>
  );
}
