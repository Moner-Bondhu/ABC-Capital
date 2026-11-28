"use client";

import { MeshDistortMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { BufferGeometry, Group, Mesh, Vector3 } from "three";
import { seededRandom } from "@/lib/random";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SceneProps } from "./types";

/** A soft, breathing form with orbiting particles. */
export default function LifeCare({ tint }: SceneProps) {
  const blob = useRef<Mesh>(null);
  const orbit = useRef<Group>(null);
  const reduced = useReducedMotion();

  const particles = useMemo(() => {
    const rand = seededRandom(11);
    const pts: Vector3[] = [];
    for (let i = 0; i < 260; i++) {
      const a = rand() * Math.PI * 2;
      const r = 1.6 + rand() * 0.7;
      pts.push(new Vector3(Math.cos(a) * r, (rand() - 0.5) * 0.5, Math.sin(a) * r));
    }
    return new BufferGeometry().setFromPoints(pts);
  }, []);

  useFrame(({ clock }, d) => {
    const t = clock.elapsedTime;
    if (blob.current && !reduced) {
      // Heartbeat-like pulse: two quick beats, then rest.
      const beat = Math.pow(Math.max(0, Math.sin(t * 2.4)), 12) * 0.06;
      blob.current.scale.setScalar(1 + beat);
      blob.current.rotation.y += d * 0.15;
    }
    if (orbit.current && !reduced) orbit.current.rotation.y -= d * 0.12;
  });

  return (
    <>
      <mesh ref={blob}>
        <icosahedronGeometry args={[1.05, 24]} />
        <MeshDistortMaterial
          color={tint}
          emissive={tint}
          emissiveIntensity={0.25}
          roughness={0.15}
          metalness={0.1}
          distort={reduced ? 0.15 : 0.35}
          speed={reduced ? 0 : 1.6}
        />
      </mesh>
      <group ref={orbit} rotation={[0.35, 0, 0.15]}>
        <points geometry={particles}>
          <pointsMaterial color="#E0E7FF" size={0.03} transparent opacity={0.8} toneMapped={false} />
        </points>
      </group>
    </>
  );
}
