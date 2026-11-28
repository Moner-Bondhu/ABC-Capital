"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import {
  AdditiveBlending,
  BackSide,
  Color,
  Group,
  InstancedMesh,
  Mesh,
  Object3D,
  QuadraticBezierCurve3,
  ShaderMaterial,
  TubeGeometry,
} from "three";
import dots from "@/data/globe-dots.json";
import { arcs, hubs } from "@/data/hubs";
import { latLngToVector3 } from "@/lib/geo";
import { useReducedMotion } from "@/lib/useReducedMotion";

const R = 1.6;
const ACCENT = new Color("#3B82F6");
const GLOW = new Color("#93C5FD");

function LandDots() {
  const ref = useRef<InstancedMesh>(null);
  const points = dots as [number, number][];

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const o = new Object3D();
    const color = new Color();
    points.forEach(([lat, lng], i) => {
      const p = latLngToVector3(lat, lng, R);
      o.position.copy(p);
      o.lookAt(p.clone().multiplyScalar(2));
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      // Subtle variation so the land reads as texture, not a flat fill.
      color.copy(ACCENT).lerp(GLOW, Math.random() * 0.45);
      mesh.setColorAt(i, color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [points]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, points.length]}>
      <circleGeometry args={[0.0105, 6]} />
      <meshBasicMaterial toneMapped={false} transparent opacity={0.9} />
    </instancedMesh>
  );
}

const atmosphereShader = {
  vertexShader: /* glsl */ `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    varying vec3 vNormal;
    uniform vec3 uColor;
    void main() {
      float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
      gl_FragColor = vec4(uColor, 1.0) * intensity;
    }`,
};

function Atmosphere() {
  const uniforms = useMemo(() => ({ uColor: { value: new Color("#3B82F6") } }), []);
  return (
    <mesh scale={1.18}>
      <sphereGeometry args={[R, 64, 64]} />
      <shaderMaterial
        args={[{ ...atmosphereShader, uniforms }]}
        side={BackSide}
        blending={AdditiveBlending}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

const arcShader = {
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    varying vec2 vUv;
    uniform float uTime;
    uniform float uOffset;
    uniform vec3 uColor;
    void main() {
      float head = fract(uTime * 0.22 + uOffset) * 1.6 - 0.3;
      float d = head - vUv.x;
      float trail = smoothstep(0.35, 0.0, d) * step(0.0, d);
      float base = 0.12;
      float a = max(trail, base);
      gl_FragColor = vec4(uColor * (1.0 + trail * 1.5), a);
    }`,
};

function Arcs() {
  const materials = useRef<ShaderMaterial[]>([]);
  const reduced = useReducedMotion();

  const geometries = useMemo(() => {
    const byId = Object.fromEntries(hubs.map((h) => [h.id, h]));
    return arcs.map(([a, b]) => {
      const start = latLngToVector3(byId[a].lat, byId[a].lng, R);
      const end = latLngToVector3(byId[b].lat, byId[b].lng, R);
      const dist = start.distanceTo(end);
      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(R + dist * 0.45);
      const curve = new QuadraticBezierCurve3(start, mid, end);
      return new TubeGeometry(curve, 64, 0.0055, 6, false);
    });
  }, []);

  useFrame(({ clock }) => {
    const t = reduced ? 0 : clock.elapsedTime;
    materials.current.forEach((m) => {
      if (m) m.uniforms.uTime.value = t;
    });
  });

  return (
    <>
      {geometries.map((g, i) => (
        <mesh key={i} geometry={g}>
          <shaderMaterial
            ref={(m: ShaderMaterial | null) => {
              if (m) materials.current[i] = m;
            }}
            args={[
              {
                ...arcShader,
                uniforms: {
                  uTime: { value: 0 },
                  uOffset: { value: i / geometries.length },
                  uColor: { value: new Color("#60A5FA") },
                },
              },
            ]}
            transparent
            depthWrite={false}
            blending={AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      ))}
    </>
  );
}

function Hubs() {
  const rings = useRef<(Mesh | null)[]>([]);
  const reduced = useReducedMotion();
  const placed = useMemo(
    () =>
      hubs.map((h) => {
        const p = latLngToVector3(h.lat, h.lng, R * 1.002);
        const o = new Object3D();
        o.position.copy(p);
        o.lookAt(p.clone().multiplyScalar(2));
        return { id: h.id, position: o.position.clone(), quaternion: o.quaternion.clone() };
      }),
    [],
  );

  useFrame(({ clock }) => {
    rings.current.forEach((m, i) => {
      if (!m) return;
      const t = reduced ? 0.5 : (clock.elapsedTime * 0.6 + i * 0.37) % 1;
      m.scale.setScalar(1 + t * 3);
      (m.material as { opacity: number }).opacity = 1 - t;
    });
  });

  return (
    <>
      {placed.map((h, i) => (
        <group key={h.id} position={h.position} quaternion={h.quaternion}>
          <mesh>
            <circleGeometry args={[0.022, 16]} />
            <meshBasicMaterial color="#DBEAFE" toneMapped={false} />
          </mesh>
          <mesh ref={(m) => { rings.current[i] = m; }}>
            <ringGeometry args={[0.024, 0.032, 32]} />
            <meshBasicMaterial color="#60A5FA" transparent toneMapped={false} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </>
  );
}

export default function Globe() {
  const group = useRef<Group>(null);
  const reduced = useReducedMotion();

  useFrame(({ pointer }, delta) => {
    const g = group.current;
    if (!g) return;
    if (!reduced) g.rotation.y += delta * 0.06;
    // Mouse parallax tilt.
    g.rotation.x += (pointer.y * 0.25 + 0.25 - g.rotation.x) * 0.04;
    g.position.x += (pointer.x * 0.15 - g.position.x) * 0.04;
  });

  return (
    <group ref={group} rotation={[0.25, -1.6, 0]}>
      <mesh>
        <sphereGeometry args={[R * 0.995, 64, 64]} />
        <meshBasicMaterial color="#070B18" />
      </mesh>
      <LandDots />
      <Arcs />
      <Hubs />
      <Atmosphere />
    </group>
  );
}
