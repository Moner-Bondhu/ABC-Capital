"use client";

import { useMemo } from "react";
import { Vector3 } from "three";
import { seededRandom } from "@/lib/random";
import { Dots, Segments, Spin, lineDots, v } from "../stipple";
import { SIGNAL } from "../palette";

/** A radar scope: dotted rings and spokes, signal points, and one blue sweep line. */
export default function DefenseTech() {
  const { grid, signals, sweep, contacts } = useMemo(() => {
    const grid: Vector3[] = [];
    [0.6, 1.1, 1.6, 2.1].forEach((r) => {
      const n = Math.round((2 * Math.PI * r) / 0.06);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        grid.push(v(Math.cos(a) * r, Math.sin(a) * r, 0));
      }
    });
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 6;
      grid.push(...lineDots(v(-Math.cos(a) * 2.1, -Math.sin(a) * 2.1, 0), v(Math.cos(a) * 2.1, Math.sin(a) * 2.1, 0), 0.12));
    }
    const rand = seededRandom(23);
    const signals: Vector3[] = [];
    const contacts: Vector3[] = [];
    for (let i = 0; i < 16; i++) {
      const a = rand() * Math.PI * 2;
      const r = 0.4 + rand() * 1.6;
      const p = v(Math.cos(a) * r, Math.sin(a) * r, 0);
      // Contacts just behind the sweep line (angle ~0.5 rad) are drawn in blue.
      (a > 0.15 && a < 0.9 ? contacts : signals).push(p);
    }
    const sweepAngle = 0.5;
    return {
      grid,
      signals,
      contacts,
      sweep: [v(0, 0, 0), v(Math.cos(sweepAngle) * 2.1, Math.sin(sweepAngle) * 2.1, 0)],
    };
  }, []);

  return (
    <Spin tilt={[-1.0, 0, 0]} axis="z" speed={0.12}>
      <Dots points={grid} size={0.028} opacity={0.45} />
      <Dots points={signals} size={0.07} opacity={0.7} />
      <Segments pairs={sweep} />
      <Dots points={contacts} size={0.09} color={SIGNAL} opacity={0.95} />
    </Spin>
  );
}
