"use client";

import { useMemo } from "react";
import { Euler, Vector3 } from "three";
import { Dots, Occluder, Segments, Spin, fibSphere, ringDots, v } from "./stipple";
import { SIGNAL } from "./palette";

const ORBIT = 1.65;

/** The company at the center, four kinds of support on dotted orbits, each tied back with a blue line. */
export default function PlatformScene() {
  const { core, rings, satellites, links, hubs } = useMemo(() => {
    const tilts = [0.25, -0.4, 0.6, -0.15];
    const core = fibSphere(260, 0.55);
    const rings: Vector3[] = [];
    const satellites: Vector3[] = [];
    const links: Vector3[] = [];
    const hubs: Vector3[] = [];
    tilts.forEach((tilt, i) => {
      const e = new Euler(tilt, (i * Math.PI) / 4, 0);
      rings.push(...ringDots(ORBIT, 0.08).map((p) => p.applyEuler(e)));
      const a = (i * Math.PI * 2) / tilts.length + 0.4;
      const c = v(Math.cos(a) * ORBIT, 0, Math.sin(a) * ORBIT).applyEuler(e);
      satellites.push(...fibSphere(45, 0.16, c));
      links.push(v(0, 0, 0).add(c.clone().normalize().multiplyScalar(0.58)), c);
      hubs.push(c);
    });
    return { core, rings, satellites, links, hubs };
  }, []);

  return (
    <Spin tilt={[0.3, 0, 0]} speed={0.07}>
      <Occluder radius={0.53} />
      <Dots points={core} size={0.035} opacity={0.7} />
      <Dots points={rings} size={0.028} opacity={0.35} />
      <Dots points={satellites} size={0.03} />
      <Segments pairs={links} />
      <Dots points={hubs} size={0.07} color={SIGNAL} opacity={0.9} />
    </Spin>
  );
}
