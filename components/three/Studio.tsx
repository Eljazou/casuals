"use client";

import { Environment, Lightformer } from "@react-three/drei";

/** Procedural studio lighting — no HDR download, just light cards baked into an env map. */
export default function Studio({ warm = 1 }: { warm?: number }) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <spotLight position={[-4, 7, 5]} angle={0.45} penumbra={0.9} intensity={60 * warm} color="#ffd9a8" castShadow />
      <directionalLight position={[5, 2, -4]} intensity={1.6} color="#8fa6c9" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff1dc" position={[-3, 3, 4]} scale={[4, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#c9d6ff" position={[4, 1, -3]} scale={[3, 5, 1]} />
        <Lightformer form="ring" intensity={1.2} color="#ffffff" position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={3} />
        <Lightformer form="rect" intensity={0.6} color="#b07a45" position={[0, -3, 2]} scale={[8, 1, 1]} />
      </Environment>
    </>
  );
}
