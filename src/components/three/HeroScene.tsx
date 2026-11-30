"use client";

import { Canvas } from "@react-three/fiber";
import HeroObject from "./HeroObject";
import Particles from "./Particles";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function HeroScene() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (isMobile !== false || reduceMotion !== false) return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <HeroObject />
      <Particles />
    </Canvas>
  );
}