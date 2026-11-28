"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import { Color, Group, InstancedMesh, Object3D, Quaternion, Vector3 } from "three";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SceneProps } from "./types";

const STEPS = 34;
const HEIGHT = 4.2;
const RADIUS = 0.75;

/** A rotating DNA double helix. */
export default function HealthTech({ tint }: SceneProps) {
  const group = useRef<Group>(null);
  const spheres = useRef<InstancedMesh>(null);
  const rungs = useRef<InstancedMesh>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const s = spheres.current;
    const r = rungs.current;
    if (!s || !r) return;
    const o = new Object3D();
    const a = new Color(tint);
    const b = new Color("#E0F2FE");
    const up = new Vector3(0, 1, 0);
    for (let i = 0; i < STEPS; i++) {
      const t = i / STEPS;
      const y = (t - 0.5) * HEIGHT;
      const ang = t * Math.PI * 4;
      const p1 = new Vector3(Math.cos(ang) * RADIUS, y, Math.sin(ang) * RADIUS);
      const p2 = new Vector3(Math.cos(ang + Math.PI) * RADIUS, y, Math.sin(ang + Math.PI) * RADIUS);
      [p1, p2].forEach((p, k) => {
        o.position.copy(p);
        o.scale.setScalar(1);
        o.quaternion.identity();
        o.updateMatrix();
        s.setMatrixAt(i * 2 + k, o.matrix);
        s.setColorAt(i * 2 + k, k ? b : a);
      });
      const dir = p2.clone().sub(p1);
      o.position.copy(p1).add(p2).multiplyScalar(0.5);
      o.quaternion.copy(new Quaternion().setFromUnitVectors(up, dir.clone().normalize()));
      o.scale.set(1, dir.length(), 1);
      o.updateMatrix();
      r.setMatrixAt(i, o.matrix);
    }
    s.instanceMatrix.needsUpdate = true;
    if (s.instanceColor) s.instanceColor.needsUpdate = true;
    r.instanceMatrix.needsUpdate = true;
  }, [tint]);

  useFrame(({ clock }, d) => {
    const g = group.current;
    if (!g || reduced) return;
    g.rotation.y += d * 0.5;
    g.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.08;
  });

  return (
    <group ref={group} rotation={[0, 0, 0.45]}>
      <instancedMesh ref={spheres} args={[undefined, undefined, STEPS * 2]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshStandardMaterial emissive={tint} emissiveIntensity={0.6} roughness={0.3} metalness={0.2} />
      </instancedMesh>
      <instancedMesh ref={rungs} args={[undefined, undefined, STEPS]}>
        <cylinderGeometry args={[0.012, 0.012, 1, 6]} />
        <meshBasicMaterial color={tint} transparent opacity={0.45} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
