"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { BoxGeometry, EdgesGeometry, Group } from "three";
import { seededRandom } from "@/lib/random";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SceneProps } from "./types";

/** A city block of wireframe buildings assembling floor by floor. */
export default function ConstructionTech({ tint }: SceneProps) {
  const group = useRef<Group>(null);
  const buildings = useRef<(Group | null)[]>([]);
  const reduced = useReducedMotion();

  const edges = useMemo(() => new EdgesGeometry(new BoxGeometry(1, 1, 1)), []);
  const plan = useMemo(() => {
    const out: { x: number; z: number; w: number; d: number; h: number; delay: number }[] = [];
    const rand = seededRandom(7);
    for (let gx = -2; gx <= 2; gx++) {
      for (let gz = -2; gz <= 2; gz++) {
        if (rand() < 0.18) continue;
        const center = 1 - Math.hypot(gx, gz) / 3.2;
        out.push({
          x: gx * 0.62,
          z: gz * 0.62,
          w: 0.32 + rand() * 0.18,
          d: 0.32 + rand() * 0.18,
          h: 0.3 + center * 1.9 + rand() * 0.6,
          delay: rand() * 3,
        });
      }
    }
    return out;
  }, []);

  const FLOOR = 0.12;

  useFrame(({ clock }, d) => {
    if (group.current && !reduced) group.current.rotation.y += d * 0.1;
    const t = clock.elapsedTime;
    buildings.current.forEach((b, i) => {
      if (!b) return;
      const p = plan[i];
      const cycle = 8;
      const local = reduced ? cycle : ((t + p.delay) % (cycle + 2));
      const progress = Math.min(1, local / cycle);
      // Snap to whole floors so the building visibly "assembles".
      const floors = Math.max(1, Math.ceil((progress * p.h) / FLOOR));
      const h = Math.min(p.h, floors * FLOOR);
      b.scale.set(p.w, h, p.d);
      b.position.y = h / 2;
    });
  });

  return (
    <group ref={group} rotation={[0.45, 0.6, 0]} position={[0, -1.1, 0]}>
      <gridHelper args={[4.4, 22, tint, "#1E293B"]} />
      {plan.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]} ref={(g) => { buildings.current[i] = g; }}>
          <lineSegments geometry={edges}>
            <lineBasicMaterial color={tint} toneMapped={false} />
          </lineSegments>
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#0B1530" transparent opacity={0.6} metalness={0.5} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
