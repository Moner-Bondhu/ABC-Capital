"use client";

import dynamic from "next/dynamic";

const fallback = () => <div aria-hidden className="canvas-fallback absolute inset-0" />;

/** Client-only, code-split 3D entry points (safe to render from Server Components). */
export const LazyGlobe = dynamic(() => import("./GlobeCanvas"), { ssr: false, loading: fallback });
export const LazySectorScene = dynamic(() => import("./SectorCanvas"), { ssr: false, loading: fallback });
