"use client";

import { useMemo } from "react";
import { Vector3 } from "three";
import { Dots, Occluder, Segments, Spin, fibSphere, polyline, ringDots, v } from "../stipple";

/** One heartbeat shape over phase p in [0, 1): flat, small bump, spike, dip, flat. */
function beat(p: number) {
  if (p < 0.4) return 0;
  if (p < 0.44) return ((p - 0.4) / 0.04) * 0.06;
  if (p < 0.47) return 0.06 - ((p - 0.44) / 0.03) * 0.22;
  if (p < 0.5) return -0.16 + ((p - 0.47) / 0.03) * 0.5;
  if (p < 0.53) return 0.34 - ((p - 0.5) / 0.03) * 0.44;
  if (p < 0.58) return -0.1 + ((p - 0.53) / 0.05) * 0.1;
  return 0;
}

/** A dotted sphere with a ring of dots, and a blue heartbeat line around its middle. */
export default function LifeCare() {
  const { sphere, orbit, pulse } = useMemo(() => {
    const pts: Vector3[] = [];
    const n = 420;
    for (let i = 0; i < n; i++) {
      const th = (i / n) * Math.PI * 2;
      const r = 1.32;
      pts.push(v(Math.cos(th) * r, beat(((th / (Math.PI * 2)) * 3) % 1), Math.sin(th) * r));
    }
    return {
      sphere: fibSphere(700, 1.1),
      orbit: ringDots(1.85, 0.07),
      pulse: polyline(pts, true),
    };
  }, []);

  return (
    <Spin tilt={[0.3, 0, 0.12]} speed={0.08}>
      <Occluder radius={1.08} />
      <Dots points={sphere} size={0.032} />
      <Dots points={orbit} size={0.03} opacity={0.4} />
      <Segments pairs={pulse} />
    </Spin>
  );
}
