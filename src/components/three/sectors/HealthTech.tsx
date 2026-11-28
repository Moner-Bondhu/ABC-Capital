"use client";

import { useMemo } from "react";
import { Vector3 } from "three";
import { Dots, Segments, Spin, v } from "../stipple";
import { SIGNAL } from "../palette";

const N = 110;
const HEIGHT = 4.2;
const RADIUS = 0.75;

/** A double helix: two dotted strands with thin blue rungs. */
export default function HealthTech() {
  const { dots, rungs, ends } = useMemo(() => {
    const a: Vector3[] = [];
    const b: Vector3[] = [];
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const y = (t - 0.5) * HEIGHT;
      const ang = t * Math.PI * 4;
      a.push(v(Math.cos(ang) * RADIUS, y, Math.sin(ang) * RADIUS));
      b.push(v(Math.cos(ang + Math.PI) * RADIUS, y, Math.sin(ang + Math.PI) * RADIUS));
    }
    const rungs: Vector3[] = [];
    const ends: Vector3[] = [];
    for (let i = 3; i < N; i += 6) {
      rungs.push(a[i], b[i]);
      ends.push(a[i], b[i]);
    }
    return { dots: [...a, ...b], rungs, ends };
  }, []);

  return (
    <Spin tilt={[0, 0, 0.45]} speed={0.15}>
      <Dots points={dots} size={0.04} />
      <Segments pairs={rungs} opacity={0.55} />
      <Dots points={ends} size={0.06} color={SIGNAL} opacity={0.9} />
    </Spin>
  );
}
