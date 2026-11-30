  return (
    <group ref={groupRef} position={[1.5, 0, 0]}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[0.9, 0.25, 128, 16]} />
        <meshBasicMaterial color="#c6f135" wireframe transparent opacity={0.7} />
      </mesh>
    </group>
  );