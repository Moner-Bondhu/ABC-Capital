"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

type Props = {
  children: ReactNode;
  className?: string;
  camera?: CanvasProps["camera"];
};

/**
 * Client-only canvas that mounts the first time it scrolls into view and
 * pauses rendering whenever it is off-screen. It is transparent; whatever sits
 * behind it (the static SVG globe) shows until the first frame and whenever
 * WebGL is unavailable.
 */
export default function CanvasShell({ children, className, camera }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time capability check on mount
    setSupported(hasWebGL());
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("relative h-full w-full overflow-hidden", className)}>
      {supported && seen && (
        <Canvas
          className="!absolute inset-0"
          dpr={[1, 2]}
          frameloop={inView ? "always" : "never"}
          camera={camera ?? { position: [0, 0, 5], fov: 45 }}
          flat
          resize={{ scroll: false, debounce: 0 }}
          gl={{ antialias: true, alpha: true }}
          aria-hidden
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      )}
    </div>
  );
}
