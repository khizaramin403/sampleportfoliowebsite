"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Group, Mesh } from "three";

export default function HeroObject() {
  const groupRef = useRef<Group>(null);
  const meshRef = useRef<Mesh>(null);
  const pointer = useThree((state) => state.pointer);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.rotation.y += delta * 0.15;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.x * 0.3 - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-pointer.y * 0.2 - groupRef.current.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[1.5, 0, 0]}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[0.9, 0.25, 128, 16]} />
        <meshBasicMaterial color="#c6f135" wireframe transparent opacity={0.7} />
      </mesh>
    </group>
  );
}