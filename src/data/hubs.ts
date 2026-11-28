// Points on the home-page globe: our offices, and the routes between them.
// Add portfolio cities here once the portfolio list is filled in.
export const hubs = [
  { id: "nyc", name: "New York", lat: 40.71, lng: -74.0 },
  { id: "lon", name: "London", lat: 51.51, lng: -0.13 },
  { id: "dxb", name: "Dubai", lat: 25.2, lng: 55.27 },
  { id: "sin", name: "Singapore", lat: 1.35, lng: 103.82 },
] as const;

export type HubId = (typeof hubs)[number]["id"];

export const arcs: [HubId, HubId][] = [
  ["nyc", "lon"],
  ["lon", "dxb"],
  ["dxb", "sin"],
];
