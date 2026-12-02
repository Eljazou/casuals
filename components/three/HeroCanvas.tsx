"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import Football from "./Football";
import Studio from "./Studio";

import { heroState } from "@/lib/heroState";

function Ball() {
  const group = useRef<THREE.Group>(null);
  const ball = useRef<THREE.Mesh>(null);
  const { viewport, size } = useThree();
  const mobile = size.width < 768;

  useFrame((_, dt) => {
    const g = group.current,
      b = ball.current;
    if (!g || !b) return;
    const p = heroState.progress;
    const ease = (t: number) => t * t * (3 - 2 * t);
    const e = ease(Math.min(1, p * 1.25));

    // path: sits beside the headline, then rolls to centre stage and grows
    const startX = mobile ? 0 : viewport.width * 0.24;
    const startY = mobile ? 0.62 : -0.3;
    g.position.x = THREE.MathUtils.lerp(startX, 0, e) + heroState.px * 0.25;
    g.position.y = THREE.MathUtils.lerp(startY, mobile ? 0.1 : -0.15, e) + heroState.py * 0.15;
    const s0 = mobile ? 0.7 : 0.98;
    const s = THREE.MathUtils.lerp(s0, mobile ? 1.3 : 1.75, e);
    g.scale.setScalar(s);
    // final beat: the ball gets punted up and out of frame
    const k = Math.max(0, (p - 0.78) / 0.22);
    g.position.y += k * k * 4.5;
    g.position.z = -k * 2;

    b.rotation.y += dt * (0.25 + p * 1.6);
    b.rotation.x = THREE.MathUtils.lerp(b.rotation.x, 0.35 + heroState.py * 0.4 + p * 1.2, 0.06);
    b.rotation.z = THREE.MathUtils.lerp(b.rotation.z, -0.2 + heroState.px * 0.3, 0.06);
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.6} floatingRange={[-0.08, 0.08]}>
        <Football ref={ball} />
      </Float>
    </group>
  );
}

export default function HeroCanvas({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 35 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      shadows
      style={{ position: "absolute", inset: 0 }}
    >
      <Studio />
      <Ball />
      <Sparkles count={70} scale={[12, 7, 4]} size={2.2} speed={0.25} opacity={0.5} color="#e9d2ad" />
      <ContactShadows position={[0, -2.1, 0]} opacity={0.55} scale={12} blur={2.6} far={4} color="#000" />
    </Canvas>
  );
}
