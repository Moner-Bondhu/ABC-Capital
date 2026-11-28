import { Vector3 } from "three";

/** Convert latitude/longitude (degrees) to a point on a sphere of radius r. */
export function latLngToVector3(lat: number, lng: number, r = 1): Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}
