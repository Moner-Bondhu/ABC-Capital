"use client";

// A shared drawing kit so every scene matches the home-page globe:
// small grey dots for form, a few thin blue lines and points as the only accent.

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import { BufferGeometry, Float32BufferAttribute, Group, Vector3 } from "three";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { INK, SIGNAL } from "./palette";

/** Grey dots (or blue, for accents). `size` is in world units. */
export function Dots({
  points,
  size = 0.03,
  color = INK,
  opacity = 0.55,
}: {
  points: Vector3[];
  size?: number;
  color?: string;
  opacity?: number;
}) {
  const geo = useMemo(() => new BufferGeometry().setFromPoints(points), [points]);
  return (
    <points geometry={geo}>
      <pointsMaterial color={color} size={size} sizeAttenuation transparent opacity={opacity} depthWrite={false} />
    </points>
  );
}

/** Thin lines from a flat list of segment endpoints: [a, b, a, b, ...]. */
export function Segments({ pairs, color = SIGNAL, opacity = 1 }: { pairs: Vector3[]; color?: string; opacity?: number }) {
  const geo = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pairs.flatMap((p) => [p.x, p.y, p.z]), 3));
    return g;
  }, [pairs]);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineSegments>
  );
}

/** A white sphere that hides the dots behind it, like the globe. Only works on a white page. */
export function Occluder({ radius, position }: { radius: number; position?: [number, number, number] }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 48, 48]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>
  );
}

/**
 * Slow rotation around one axis, the same calm pace as the globe. Stops for reduced motion.
 * With `sway` (radians), it turns gently back and forth instead of all the way round,
 * so flat drawings never show their edge.
 */
export function Spin({
  children,
  speed = 0.06,
  axis = "y",
  tilt = [0, 0, 0],
  sway,
}: {
  children: ReactNode;
  speed?: number;
  axis?: "x" | "y" | "z";
  tilt?: [number, number, number];
  sway?: number;
}) {
  const inner = useRef<Group>(null);
  const reduced = useReducedMotion();
  useFrame(({ clock }, d) => {
    const g = inner.current;
    if (!g || reduced) return;
    if (sway) g.rotation[axis] = Math.sin(clock.elapsedTime * speed) * sway;
    else g.rotation[axis] += d * speed;
  });
  return (
    <group rotation={tilt}>
      <group ref={inner}>{children}</group>
    </group>
  );
}

// ---- Geometry helpers -------------------------------------------------------

export const v = (x: number, y: number, z: number) => new Vector3(x, y, z);

/** Evenly spread points on a sphere. */
export function fibSphere(n: number, r: number, center = v(0, 0, 0)) {
  const pts: Vector3[] = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rr = Math.sqrt(1 - y * y);
    const th = i * Math.PI * (3 - Math.sqrt(5));
    pts.push(v(Math.cos(th) * rr * r + center.x, y * r + center.y, Math.sin(th) * rr * r + center.z));
  }
  return pts;
}

/** Dots along a circle in the XZ plane (y = height). */
export function ringDots(r: number, spacing = 0.06, y = 0) {
  const n = Math.max(12, Math.round((2 * Math.PI * r) / spacing));
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return v(Math.cos(a) * r, y, Math.sin(a) * r);
  });
}

/** Dots along a straight segment. */
export function lineDots(a: Vector3, b: Vector3, spacing = 0.06) {
  const n = Math.max(2, Math.round(a.distanceTo(b) / spacing));
  return Array.from({ length: n + 1 }, (_, i) => a.clone().lerp(b, i / n));
}

/** Turn a polyline into segment pairs for <Segments>. */
export function polyline(pts: Vector3[], closed = false) {
  const out: Vector3[] = [];
  for (let i = 0; i < pts.length - 1; i++) out.push(pts[i], pts[i + 1]);
  if (closed && pts.length > 2) out.push(pts[pts.length - 1], pts[0]);
  return out;
}
