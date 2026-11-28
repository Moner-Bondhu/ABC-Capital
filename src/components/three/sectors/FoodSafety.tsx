"use client";

import { useMemo } from "react";
import { Vector3 } from "three";
import { seededRandom } from "@/lib/random";
import { Dots, Segments, Spin, polyline, v } from "../stipple";
import { SIGNAL } from "../palette";

const COLS = 13;
const ROWS = 11;
const SIZE = 0.24;

/**
 * A plant floor as a hexagonal dot lattice, with a few stacked lots,
 * and one blue line tracing a single lot from cell to cell (traceability).
 */
export default function FoodSafety() {
  const { floor, stacks, trace, stops } = useMemo(() => {
    const w = SIZE * Math.sqrt(3);
    const cells: Vector3[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        cells.push(v((c - COLS / 2) * w + (r % 2 ? w / 2 : 0), 0, (r - ROWS / 2) * SIZE * 1.5));
      }
    }
    // Hexagon corners around every cell center.
    const floor: Vector3[] = [];
    cells.forEach((c) => {
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI / 3) * k + Math.PI / 6;
        floor.push(v(c.x + Math.cos(a) * SIZE * 0.9, 0, c.z + Math.sin(a) * SIZE * 0.9));
      }
    });
    const rand = seededRandom(9);
    const stacks: Vector3[] = [];
    for (let i = 0; i < 10; i++) {
      const c = cells[Math.floor(rand() * cells.length)];
      if (Math.abs(c.x) > 1.3 || Math.abs(c.z) > 1.1) continue;
      const h = 0.3 + rand() * 0.6;
      for (let y = 0.08; y <= h; y += 0.08) {
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI / 3) * k + Math.PI / 6;
          stacks.push(v(c.x + Math.cos(a) * SIZE * 0.6, y, c.z + Math.sin(a) * SIZE * 0.6));
        }
      }
    }
    // One lot's path through neighboring cells, from intake to dispatch.
    const steps: [number, number][] = [
      [1, 1], [2, 2], [2, 3], [3, 4], [4, 4], [5, 5], [5, 6], [6, 7], [7, 7], [8, 8], [8, 9], [9, 10],
    ];
    const route = steps.map(([r, c]) => cells[r * COLS + c].clone().setY(0.02));
    return { floor, stacks, trace: polyline(route), stops: route };
  }, []);

  return (
    <Spin tilt={[0.62, 0.4, 0]} speed={0.05}>
      <Dots points={floor} size={0.028} opacity={0.4} />
      <Dots points={stacks} size={0.03} opacity={0.6} />
      <Segments pairs={trace} />
      <Dots points={stops} size={0.07} color={SIGNAL} opacity={0.95} />
    </Spin>
  );
}
