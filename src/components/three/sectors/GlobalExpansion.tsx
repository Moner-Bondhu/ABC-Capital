"use client";

import { useMemo } from "react";
import { QuadraticBezierCurve3, Vector3 } from "three";
import { Dots, Occluder, Segments, Spin, fibSphere, polyline, ringDots } from "../stipple";
import { SIGNAL } from "../palette";

const R = 1.3;

/** A dotted network sphere inside a dotted orbit, with blue arcs between a few nodes. */
export default function GlobalExpansion() {
  const { sphere, orbit, arcs, nodes } = useMemo(() => {
    const sphere = fibSphere(600, R);
    const pick = [40, 180, 260, 330, 470];
    const nodes = pick.map((i) => sphere[i]);
    const arcs: Vector3[] = [];
    [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ].forEach(([a, b]) => {
      const s = nodes[a];
      const e = nodes[b];
      const mid = s.clone().add(e).multiplyScalar(0.5).normalize().multiplyScalar(R + s.distanceTo(e) * 0.35);
      arcs.push(...polyline(new QuadraticBezierCurve3(s, mid, e).getPoints(48)));
    });
    return { sphere, orbit: ringDots(2.0, 0.07), arcs, nodes };
  }, []);

  return (
    <Spin tilt={[0.35, 0, 0]} speed={0.08}>
      <Occluder radius={R * 0.98} />
      <Dots points={sphere} size={0.032} />
      <group rotation={[0.25, 0, 0.15]}>
        <Dots points={orbit} size={0.03} opacity={0.4} />
      </group>
      <Segments pairs={arcs} />
      <Dots points={nodes} size={0.08} color={SIGNAL} opacity={0.95} />
    </Spin>
  );
}
