"use client";

import CanvasShell from "./CanvasShell";
import Globe from "./Globe";

export default function GlobeCanvas() {
  return (
    <CanvasShell camera={{ position: [0, 0, 4.9], fov: 45 }}>
      <Globe />
    </CanvasShell>
  );
}
