"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import { Group, InstancedMesh, Object3D, QuadraticBezierCurve3, TubeGeometry } from "three";
import dots from "@/data/globe-dots.json";
import { arcs, hubs } from "@/data/hubs";
import { latLngToVector3 } from "@/lib/geo";
import { useReducedMotion } from "@/lib/useReducedMotion";

const R = 1.6;
const SURFACE = "#FFFFFF";
const INK = "#161F3C";
const ACCENT = "#2F4BFF";

/** Initial rotation that puts the Atlantic (New York to London) in view. */
export const GLOBE_START_ROTATION: [number, number, number] = [0.35, -1.9, 0];

function LandDots() {
  const ref = useRef<InstancedMesh>(null);
  const points = dots as [number, number][];

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const o = new Object3D();
    points.forEach(([lat, lng], i) => {
      const p = latLngToVector3(lat, lng, R);
      o.position.copy(p);
      o.lookAt(p.clone().multiplyScalar(2));
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [points]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, points.length]}>
      <circleGeometry args={[0.0085, 8]} />
      <meshBasicMaterial color={INK} transparent opacity={0.55} />
    </instancedMesh>
  );
}

function Routes() {
  const geometries = useMemo(() => {
    const byId = Object.fromEntries(hubs.map((h) => [h.id, h]));
    return arcs.map(([a, b]) => {
      const start = latLngToVector3(byId[a].lat, byId[a].lng, R);
      const end = latLngToVector3(byId[b].lat, byId[b].lng, R);
      const dist = start.distanceTo(end);
      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(R + dist * 0.3);
      return new TubeGeometry(new QuadraticBezierCurve3(start, mid, end), 64, 0.004, 6, false);
    });
  }, []);

  return (
    <>
      {geometries.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshBasicMaterial color={ACCENT} />
        </mesh>
      ))}
    </>
  );
}

function Offices() {
  const placed = useMemo(
    () =>
      hubs.map((h) => {
        const p = latLngToVector3(h.lat, h.lng, R * 1.003);
        const o = new Object3D();
        o.position.copy(p);
        o.lookAt(p.clone().multiplyScalar(2));
        return { id: h.id, position: o.position.clone(), quaternion: o.quaternion.clone() };
      }),
    [],
  );

  return (
    <>
      {placed.map((h) => (
        <mesh key={h.id} position={h.position} quaternion={h.quaternion}>
          <circleGeometry args={[0.028, 24]} />
          <meshBasicMaterial color={ACCENT} />
        </mesh>
      ))}
    </>
  );
}

export default function Globe() {
  const group = useRef<Group>(null);
  const reduced = useReducedMotion();

  useFrame((_, delta) => {
    if (!reduced && group.current) group.current.rotation.y += delta * 0.03;
  });

  return (
    <group ref={group} rotation={GLOBE_START_ROTATION}>
      {/* White sphere hides the dots on the far side. */}
      <mesh>
        <sphereGeometry args={[R * 0.995, 64, 64]} />
        <meshBasicMaterial color={SURFACE} />
      </mesh>
      <LandDots />
      <Routes />
      <Offices />
    </group>
  );
}
