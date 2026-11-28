import dots from "@/data/globe-dots.json";
import { hubs } from "@/data/hubs";

// Center of the orthographic view, roughly over the North Atlantic.
const LAT0 = 32;
const LNG0 = -20;
const rad = Math.PI / 180;

function project(lat: number, lng: number) {
  const φ = lat * rad;
  const λ = (lng - LNG0) * rad;
  const φ0 = LAT0 * rad;
  const cosc = Math.sin(φ0) * Math.sin(φ) + Math.cos(φ0) * Math.cos(φ) * Math.cos(λ);
  if (cosc < 0) return null; // far side
  const x = Math.cos(φ) * Math.sin(λ);
  const y = Math.cos(φ0) * Math.sin(φ) - Math.sin(φ0) * Math.cos(φ) * Math.cos(λ);
  return [100 + x * 84, 100 - y * 84] as const;
}

const landPath = (dots as [number, number][])
  .map(([lat, lng]) => project(lat, lng))
  .filter((p) => p !== null)
  .map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}h0`)
  .join("");

const offices = hubs.map((h) => ({ ...h, p: project(h.lat, h.lng) })).filter((h) => h.p);

/** A flat, print-style rendering of the globe: used before WebGL loads and when it is unavailable. */
export function GlobeStatic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx="100" cy="100" r="84" fill="none" stroke="var(--color-line)" strokeWidth="0.4" />
      <path d={landPath} stroke="var(--color-navy)" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" fill="none" />
      {offices.map((h) => (
        <circle key={h.id} cx={h.p![0]} cy={h.p![1]} r="1.8" fill="var(--color-signal)" />
      ))}
    </svg>
  );
}
