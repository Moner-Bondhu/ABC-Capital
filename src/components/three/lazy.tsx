"use client";

import dynamic from "next/dynamic";

/** Client-only, code-split 3D entry points (safe to render from Server Components). */
export const LazyGlobe = dynamic(() => import("./GlobeCanvas"), { ssr: false, loading: () => null });
export const LazySectorScene = dynamic(() => import("./SectorCanvas"), { ssr: false, loading: () => null });
