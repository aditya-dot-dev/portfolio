"use client";

import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Sphere } from "@react-three/drei";
import * as THREE from "three";
import StarField from "./StarField";

const skills = [
  { name: "React", pos: [2.5, 1, -1] as [number, number, number] },
  { name: "Next.js", pos: [-2, 2, -1.5] as [number, number, number] },
  { name: "TypeScript", pos: [0, -2.5, 0.5] as [number, number, number] },
  { name: "Node.js", pos: [-3, -0.5, 0] as [number, number, number] },
  { name: "Tailwind CSS", pos: [2, -1.5, -2] as [number, number, number] },
  { name: "Stripe", pos: [3.5, -0.5, 1] as [number, number, number] },
  { name: "Pusher", pos: [-1.5, -1.5, 2] as [number, number, number] },
  { name: "Express.js", pos: [0.15, 2.7, 0.4] as [number, number, number] },
  { name: "PostgreSQL", pos: [3.1, -2.2, -0.4] as [number, number, number] },
  { name: "MongoDB", pos: [1.15, 2.15, -2.5] as [number, number, number] },
  { name: "WebSockets", pos: [2.7, 2.15, 1.35] as [number, number, number] },
];

function SkillsOrbs() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      group.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.05;
    }
  });

  const lineGeometry = useMemo(() => {
    const points = [];
    for (let i = 0; i < skills.length; i++) {
      for (let j = i + 1; j < skills.length; j++) {
        points.push(new THREE.Vector3(...skills[i].pos));
        points.push(new THREE.Vector3(...skills[j].pos));
      }
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [skills]);

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#4f8ef7" transparent opacity={0.15} />
      </lineSegments>

      {skills.map((skill, i) => (
        <Float key={i} speed={2} rotationIntensity={1} floatIntensity={2} position={skill.pos}>
          <Sphere args={[0.08, 16, 16]}>
            <meshBasicMaterial color="#22d3ee" />
            <Html center distanceFactor={10} zIndexRange={[100, 0]}>
              <div className="px-2 py-1 rounded bg-black/40 backdrop-blur-sm border border-white/10 text-[10px] text-cyanGlow font-sora tracking-wider whitespace-nowrap shadow-[0_0_10px_rgba(34,211,238,0.3)]">
                {skill.name}
              </div>
            </Html>
          </Sphere>
        </Float>
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]} className="pointer-events-none">
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#4f8ef7" />
      <Suspense fallback={null}>
        <StarField count={1500} />
        <SkillsOrbs />
      </Suspense>
    </Canvas>
  );
}



