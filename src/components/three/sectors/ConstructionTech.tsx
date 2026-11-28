"use client";

import { useMemo } from "react";
import { Vector3 } from "three";
import { seededRandom } from "@/lib/random";
import { Dots, Segments, Spin, lineDots, v } from "../stipple";

/** The 12 edges of a box, as pairs of corners. */
function boxEdges(cx: number, cz: number, w: number, d: number, h: number) {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const z0 = cz - d / 2;
  const z1 = cz + d / 2;
  const c = [v(x0, 0, z0), v(x1, 0, z0), v(x1, 0, z1), v(x0, 0, z1), v(x0, h, z0), v(x1, h, z0), v(x1, h, z1), v(x0, h, z1)];
  const idx = [0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7];
  return idx.map((i) => c[i]);
}

/** A city block drawn in dots on a dotted site grid, with the tallest building outlined in blue. */
export default function ConstructionTech() {
  const { floor, buildings, tallest } = useMemo(() => {
    const floor: Vector3[] = [];
    for (let i = -11; i <= 11; i++) for (let j = -11; j <= 11; j++) floor.push(v(i * 0.2, 0, j * 0.2));

    const rand = seededRandom(7);
    const plan: { x: number; z: number; w: number; d: number; h: number }[] = [];
    for (let gx = -2; gx <= 2; gx++) {
      for (let gz = -2; gz <= 2; gz++) {
        if (rand() < 0.18) continue;
        const center = 1 - Math.hypot(gx, gz) / 3.2;
        plan.push({ x: gx * 0.62, z: gz * 0.62, w: 0.32 + rand() * 0.18, d: 0.32 + rand() * 0.18, h: 0.3 + center * 1.9 + rand() * 0.6 });
      }
    }
    const top = plan.reduce((a, b) => (b.h > a.h ? b : a));
    const buildings: Vector3[] = [];
    plan.forEach((p) => {
      if (p === top) return;
      const e = boxEdges(p.x, p.z, p.w, p.d, p.h);
      for (let i = 0; i < e.length; i += 2) buildings.push(...lineDots(e[i], e[i + 1], 0.06));
    });
    return { floor, buildings, tallest: boxEdges(top.x, top.z, top.w, top.d, top.h) };
  }, []);

  return (
    <group position={[0, -0.7, 0]}>
      <Spin tilt={[0.45, 0.6, 0]} speed={0.06}>
        <Dots points={floor} size={0.025} opacity={0.3} />
        <Dots points={buildings} size={0.032} />
        <Segments pairs={tallest} />
      </Spin>
    </group>
  );
}
