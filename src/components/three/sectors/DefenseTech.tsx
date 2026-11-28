"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, Color, DoubleSide, Group, Mesh } from "three";
import { seededRandom } from "@/lib/random";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SceneProps } from "./types";

const sweepShader = {
  vertexShader: /* glsl */ `
    varying vec2 vPos;
    void main() { vPos = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    varying vec2 vPos;
    uniform vec3 uColor;
    void main() {
      // Brightest at the leading edge (angle 0), fading across the sector.
      float ang = atan(vPos.y, vPos.x) / 1.0471976;
      float a = pow(clamp(1.0 - ang, 0.0, 1.0), 3.0) * 0.55;
      gl_FragColor = vec4(uColor, a);
    }`,
};

/** Abstract concentric scan rings with a rotating sweep and signal points. */
export default function DefenseTech({ tint }: SceneProps) {
  const sweep = useRef<Mesh>(null);
  const group = useRef<Group>(null);
  const dotsRef = useRef<Group>(null);
  const reduced = useReducedMotion();

  const uniforms = useMemo(() => ({ uColor: { value: new Color(tint) } }), [tint]);
  const signals = useMemo(() => {
    const rand = seededRandom(23);
    return Array.from({ length: 14 }, () => {
        const a = rand() * Math.PI * 2;
        const r = 0.4 + rand() * 1.6;
        return { a, x: Math.cos(a) * r, y: Math.sin(a) * r };
      });
  }, []);

  useFrame((_, d) => {
    if (reduced) return;
    const s = sweep.current;
    if (s) s.rotation.z -= d * 0.9;
    if (group.current) group.current.rotation.z += d * 0.03;
    const TAU = Math.PI * 2;
    const lead = s ? ((s.rotation.z % TAU) + TAU) % TAU : 0;
    dotsRef.current?.children.forEach((c, i) => {
      // Light each signal briefly just after the sweep's leading edge passes it.
      const diff = (((signals[i].a - lead) % TAU) + TAU) % TAU;
      const glow = Math.max(0.12, 1 - diff / 1.6);
      const m = (c as Mesh).material as { opacity: number };
      m.opacity = glow;
    });
  });

  return (
    <group rotation={[-1.0, 0, 0]} position={[0, -0.1, 0]}>
      <group ref={group}>
        {[0.6, 1.1, 1.6, 2.1].map((r) => (
          <mesh key={r}>
            <ringGeometry args={[r - 0.006, r + 0.006, 128]} />
            <meshBasicMaterial color={tint} transparent opacity={0.5} toneMapped={false} side={DoubleSide} />
          </mesh>
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 6]}>
            <planeGeometry args={[4.2, 0.008]} />
            <meshBasicMaterial color={tint} transparent opacity={0.22} toneMapped={false} side={DoubleSide} />
          </mesh>
        ))}
      </group>
      <mesh ref={sweep}>
        <ringGeometry args={[0.02, 2.1, 64, 1, 0, Math.PI / 3]} />
        <shaderMaterial
          args={[{ ...sweepShader, uniforms }]}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          side={DoubleSide}
        />
      </mesh>
      <group ref={dotsRef}>
        {signals.map((s, i) => (
          <mesh key={i} position={[s.x, s.y, 0.01]}>
            <circleGeometry args={[0.04, 16]} />
            <meshBasicMaterial color="#DBEAFE" transparent toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
