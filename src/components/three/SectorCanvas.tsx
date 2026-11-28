"use client";

import type { ComponentType } from "react";
import CanvasShell from "./CanvasShell";
import PlatformScene from "./PlatformScene";
import ConstructionTech from "./sectors/ConstructionTech";
import CyberSecurity from "./sectors/CyberSecurity";
import DefenseTech from "./sectors/DefenseTech";
import FoodSafety from "./sectors/FoodSafety";
import GlobalExpansion from "./sectors/GlobalExpansion";
import HealthTech from "./sectors/HealthTech";
import LifeCare from "./sectors/LifeCare";

/** One dot-and-line scene per sector slug, plus "platform" for the Platform page. */
const scenes: Record<string, { Scene: ComponentType; scale: number }> = {
  "health-tech": { Scene: HealthTech, scale: 0.85 },
  "food-safety-engineering": { Scene: FoodSafety, scale: 0.55 },
  "life-care": { Scene: LifeCare, scale: 0.95 },
  "cyber-security": { Scene: CyberSecurity, scale: 1 },
  "defense-tech": { Scene: DefenseTech, scale: 0.95 },
  "construction-real-estate-tech": { Scene: ConstructionTech, scale: 0.68 },
  "global-expansion": { Scene: GlobalExpansion, scale: 0.85 },
  platform: { Scene: PlatformScene, scale: 0.9 },
};

export default function SectorCanvas({ scene }: { scene: string }) {
  const entry = scenes[scene];
  if (!entry) return null;
  const { Scene, scale } = entry;
  return (
    <CanvasShell camera={{ position: [0, 0, 5.5], fov: 45 }}>
      <group scale={scale}>
        <Scene />
      </group>
    </CanvasShell>
  );
}
