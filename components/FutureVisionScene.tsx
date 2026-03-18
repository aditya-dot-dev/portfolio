"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron } from "@react-three/drei";
import * as THREE from "three";
import StarField from "./StarField";

function WireframeShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3;
      meshRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <Icosahedron ref={meshRef} args={[2, 1]} position={[0, 0, 0]}>
      <meshBasicMaterial color="#4f8ef7" wireframe transparent opacity={0.3} />
    </Icosahedron>
  );
}

export default function FutureVisionScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]} className="pointer-events-none">
      <Suspense fallback={null}>
        <StarField count={800} />
        <WireframeShape />
      </Suspense>
    </Canvas>
  );
}



