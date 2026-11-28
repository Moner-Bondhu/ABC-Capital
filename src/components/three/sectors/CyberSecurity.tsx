"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  EdgesGeometry,
  ExtrudeGeometry,
  Group,
  Points,
  Shape,
} from "three";
import { seededRandom } from "@/lib/random";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SceneProps } from "./types";

function shieldShape() {
  const s = new Shape();
  s.moveTo(0, 1.25);
  s.bezierCurveTo(0.45, 1.05, 0.8, 1.0, 1.0, 1.0);
  s.bezierCurveTo(1.0, 0.1, 0.75, -0.75, 0, -1.25);
  s.bezierCurveTo(-0.75, -0.75, -1.0, 0.1, -1.0, 1.0);
  s.bezierCurveTo(-0.8, 1.0, -0.45, 1.05, 0, 1.25);
  return s;
}

const COUNT = 420;

/** A layered wireframe shield with data particles flowing into it. */
export default function CyberSecurity({ tint }: SceneProps) {
  const group = useRef<Group>(null);
  const stream = useRef<Points>(null);
  const reduced = useReducedMotion();

  const { edges, inner, face } = useMemo(() => {
    const shape = shieldShape();
    const geo = new ExtrudeGeometry(shape, { depth: 0.25, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2, curveSegments: 32 });
    geo.center();
    const innerGeo = geo.clone().scale(0.72, 0.72, 1.2);
    return { edges: new EdgesGeometry(geo, 20), inner: new EdgesGeometry(innerGeo, 20), face: geo };
  }, []);

  const particles = useMemo(() => {
    const rand = seededRandom(5);
    const pos = new Float32Array(COUNT * 3);
    const speed = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (rand() - 0.5) * 6;
      pos[i * 3 + 1] = (rand() - 0.5) * 4;
      pos[i * 3 + 2] = -rand() * 6;
      speed[i] = 0.6 + rand() * 1.2;
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(pos, 3));
    return { geo: g, speed };
  }, []);

  useFrame(({ clock, pointer }, d) => {
    const g = group.current;
    if (g) {
      const wobble = reduced ? 0 : Math.sin(clock.elapsedTime * 0.6) * 0.25;
      g.rotation.y += (pointer.x * 0.4 + wobble - g.rotation.y) * 0.05;
      g.rotation.x += (-pointer.y * 0.2 - g.rotation.x) * 0.05;
    }
    if (reduced || !stream.current) return;
    const attr = particles.geo.getAttribute("position") as BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < COUNT; i++) {
      arr[i * 3 + 2] += d * particles.speed[i] * 1.5;
      // Pull particles toward the shield as they approach it.
      arr[i * 3] *= 1 - d * 0.35;
      arr[i * 3 + 1] *= 1 - d * 0.35;
      if (arr[i * 3 + 2] > 0) {
        arr[i * 3] = (Math.random() - 0.5) * 6;
        arr[i * 3 + 1] = (Math.random() - 0.5) * 4;
        arr[i * 3 + 2] = -6;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <>
      <points ref={stream} geometry={particles.geo}>
        <pointsMaterial color={tint} size={0.035} transparent opacity={0.85} toneMapped={false} depthWrite={false} />
      </points>
      <group ref={group}>
        <mesh geometry={face}>
          <meshStandardMaterial color="#0A1530" transparent opacity={0.55} roughness={0.2} metalness={0.6} />
        </mesh>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color={tint} toneMapped={false} />
        </lineSegments>
        <lineSegments geometry={inner}>
          <lineBasicMaterial color="#BFDBFE" transparent opacity={0.6} toneMapped={false} />
        </lineSegments>
      </group>
    </>
  );
}
