"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Color, Group, InstancedMesh, Mesh, Object3D } from "three";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SceneProps } from "./types";

const COLS = 13;
const ROWS = 11;
const SIZE = 0.24;

/** A hexagonal lattice that rises as a scanning plane passes over it. */
export default function FoodSafety({ tint }: SceneProps) {
  const mesh = useRef<InstancedMesh>(null);
  const scanner = useRef<Mesh>(null);
  const group = useRef<Group>(null);
  const reduced = useReducedMotion();

  const cells = useMemo(() => {
    const out: { x: number; z: number }[] = [];
    const w = SIZE * Math.sqrt(3);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        out.push({
          x: (c - COLS / 2) * w + (r % 2 ? w / 2 : 0),
          z: (r - ROWS / 2) * SIZE * 1.5,
        });
      }
    }
    return out;
  }, []);

  const o = useMemo(() => new Object3D(), []);
  const base = useMemo(() => new Color("#0F1A33"), []);
  const hot = useMemo(() => new Color(tint), [tint]);
  const tmp = useMemo(() => new Color(), []);

  useFrame(({ clock }, d) => {
    const m = mesh.current;
    if (!m) return;
    const t = reduced ? 1.5 : clock.elapsedTime;
    const scanX = Math.sin(t * 0.6) * 1.8;
    if (scanner.current) scanner.current.position.x = scanX;
    cells.forEach((c, i) => {
      const near = Math.max(0, 1 - Math.abs(c.x - scanX) / 0.6);
      const wave = Math.sin(c.x * 1.5 + c.z * 1.2 + t * 1.2) * 0.5 + 0.5;
      const h = 0.08 + wave * 0.18 + near * 0.5;
      o.position.set(c.x, h / 2, c.z);
      o.scale.set(1, h, 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      tmp.copy(base).lerp(hot, 0.25 + near * 0.75);
      m.setColorAt(i, tmp);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    if (group.current && !reduced) group.current.rotation.y += d * 0.05;
  });

  return (
    <group ref={group} rotation={[0.62, 0.4, 0]} position={[0, -0.4, 0]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, cells.length]}>
        <cylinderGeometry args={[SIZE * 0.92, SIZE * 0.92, 1, 6]} />
        <meshStandardMaterial roughness={0.35} metalness={0.4} />
      </instancedMesh>
      <mesh ref={scanner} position={[0, 0.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[3.6, 1.2]} />
        <meshBasicMaterial color={tint} transparent opacity={0.12} toneMapped={false} depthWrite={false} />
      </mesh>
    </group>
  );
}
