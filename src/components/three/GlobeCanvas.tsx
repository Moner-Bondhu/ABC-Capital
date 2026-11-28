"use client";

import { Bloom, EffectComposer } from "@react-three/postprocessing";
import CanvasShell from "./CanvasShell";
import Globe from "./Globe";

export default function GlobeCanvas() {
  return (
    <CanvasShell camera={{ position: [0, 0, 5.2], fov: 45 }}>
      <Globe />
      <EffectComposer>
        <Bloom intensity={0.9} luminanceThreshold={0.2} luminanceSmoothing={0.8} mipmapBlur />
      </EffectComposer>
    </CanvasShell>
  );
}
