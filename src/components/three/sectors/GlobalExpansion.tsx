"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { BufferGeometry, Float32BufferAttribute, Group, Vector3 } from "three";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SceneProps } from "./types";

/** A network of nodes on a sphere shell, wrapped in orbiting rings. */
export default function GlobalExpansion({ tint }: SceneProps) {
  const group = useRef<Group>(null);
  const rings = useRef<Group>(null);
  const reduced = useReducedMotion();

  const { nodes, links } = useMemo(() => {
    const pts: Vector3[] = [];
    const n = 90;
    for (let i = 0; i < n; i++) {
      // Fibonacci sphere
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * Math.PI * (3 - Math.sqrt(5));
      pts.push(new Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(1.3));
    }
    const pos: number[] = [];
    pts.forEach((a, i) =>
      pts.slice(i + 1).forEach((b) => {
        if (a.distanceTo(b) < 0.5) pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }),
    );
    const linkGeo = new BufferGeometry();
    linkGeo.setAttribute("position", new Float32BufferAttribute(pos, 3));
    const nodeGeo = new BufferGeometry().setFromPoints(pts);
    return { nodes: nodeGeo, links: linkGeo };
  }, []);

  useFrame((_, d) => {
    if (reduced) return;
    if (group.current) group.current.rotation.y += d * 0.15;
    if (rings.current) {
      rings.current.children.forEach((c, i) => {
        c.rotation.z += d * (0.2 + i * 0.12) * (i % 2 ? -1 : 1);
      });
    }
  });

  return (
    <>
      <group ref={group}>
        <points geometry={nodes}>
          <pointsMaterial color="#DBEAFE" size={0.06} sizeAttenuation toneMapped={false} />
        </points>
        <lineSegments geometry={links}>
          <lineBasicMaterial color={tint} transparent opacity={0.45} toneMapped={false} />
        </lineSegments>
      </group>
      <group ref={rings}>
        {[1.75, 2.0, 2.25].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2 + (i - 1) * 0.5, i * 0.6, 0]}>
            <torusGeometry args={[r, 0.006, 8, 160]} />
            <meshBasicMaterial color={tint} transparent opacity={0.6 - i * 0.12} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </>
  );
}
