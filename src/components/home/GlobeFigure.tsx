import { hubs } from "@/data/hubs";
import { LazyGlobe } from "../three/lazy";
import { GlobeStatic } from "../three/GlobeStatic";

export function GlobeFigure({ caption = true }: { caption?: boolean }) {
  return (
    <figure>
      <div className="relative aspect-square w-full">
        <GlobeStatic className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0">
          <LazyGlobe />
        </div>
      </div>
      {caption && (
        <figcaption className="meta mt-3 text-center">Our offices: {hubs.map((h) => h.name).join(" · ")}</figcaption>
      )}
    </figure>
  );
}
