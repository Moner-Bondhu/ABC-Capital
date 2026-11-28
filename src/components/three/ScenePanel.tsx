import { cn } from "@/lib/cn";
import { LazySectorScene } from "./lazy";

/** One of the dot-and-line 3D scenes, floating on the white page like the home globe, with a mono caption. */
export function ScenePanel({ scene, caption, className }: { scene: string; caption?: string; className?: string }) {
  return (
    <figure className={cn("w-full", className)}>
      <div className="relative aspect-square w-full">
        <LazySectorScene scene={scene} />
      </div>
      {caption && <figcaption className="meta mt-3 text-center">{caption}</figcaption>}
    </figure>
  );
}
