"use client";

import { useMemo } from "react";
import { Shape, Vector2, Vector3 } from "three";
import { Dots, Segments, Spin, polyline, v } from "../stipple";

function shieldOutline(n: number) {
  const s = new Shape();
  s.moveTo(0, 1.25);
  s.bezierCurveTo(0.45, 1.05, 0.8, 1.0, 1.0, 1.0);
  s.bezierCurveTo(1.0, 0.1, 0.75, -0.75, 0, -1.25);
  s.bezierCurveTo(-0.75, -0.75, -1.0, 0.1, -1.0, 1.0);
  s.bezierCurveTo(-0.8, 1.0, -0.45, 1.05, 0, 1.25);
  return s.getSpacedPoints(n);
}

function inside(p: Vector2, poly: Vector2[]) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i];
    const b = poly[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) hit = !hit;
  }
  return hit;
}

/** A shield: dotted front and back outlines, a dotted face, and one blue inner outline. */
export default function CyberSecurity() {
  const { dots, inner } = useMemo(() => {
    const outline = shieldOutline(140);
    const dots: Vector3[] = [];
    outline.forEach((p) => {
      dots.push(v(p.x, p.y, 0.16), v(p.x, p.y, -0.16));
    });
    for (let x = -1; x <= 1; x += 0.1) {
      for (let y = -1.25; y <= 1.25; y += 0.1) {
        if (inside(new Vector2(x, y), outline)) dots.push(v(x, y, 0.16));
      }
    }
    const innerPts = shieldOutline(120).map((p) => v(p.x * 0.68, p.y * 0.68, 0.2));
    return { dots, inner: polyline(innerPts, true) };
  }, []);

  return (
    <Spin speed={0.45} sway={0.55}>
      <Dots points={dots} size={0.035} />
      <Segments pairs={inner} />
    </Spin>
  );
}
