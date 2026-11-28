"use client";

import type { ComponentType } from "react";
import type { SceneKey } from "@/data/sectors";
import CanvasShell from "./CanvasShell";
import ConstructionTech from "./sectors/ConstructionTech";
import CyberSecurity from "./sectors/CyberSecurity";
import DefenseTech from "./sectors/DefenseTech";
import FoodSafety from "./sectors/FoodSafety";
import GlobalExpansion from "./sectors/GlobalExpansion";
import HealthTech from "./sectors/HealthTech";
import LifeCare from "./sectors/LifeCare";
import type { SceneProps } from "./sectors/types";

const scenes: Record<SceneKey, ComponentType<SceneProps>> = {
  global: GlobalExpansion,
  health: HealthTech,
  food: FoodSafety,
  lifecare: LifeCare,
  cyber: CyberSecurity,
  defense: DefenseTech,
  construction: ConstructionTech,
};

// Per-scene framing so every scene fits its canvas.
const scales: Record<SceneKey, number> = {
  global: 0.8,
  health: 0.85,
  food: 0.6,
  lifecare: 1,
  cyber: 1,
  defense: 0.72,
  construction: 0.74,
};

export default function SectorCanvas({ scene, tint }: { scene: SceneKey; tint: string }) {
  const Scene = scenes[scene];
  return (
    <CanvasShell camera={{ position: [0, 0, 5.5], fov: 45 }}>
      <ambientLight intensity={0.6} />
      <hemisphereLight args={["#dbeafe", "#05070d", 0.8]} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <pointLight position={[-3, -2, 2]} intensity={8} color={tint} />
      <group scale={scales[scene]}>
        <Scene tint={tint} />
      </group>
    </CanvasShell>
  );
}
