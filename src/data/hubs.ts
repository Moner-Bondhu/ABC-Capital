// Investment hubs shown on the home-page globe, with the arcs between them.
export const hubs = [
  { id: "nyc", name: "New York", lat: 40.71, lng: -74.0 },
  { id: "sf", name: "San Francisco", lat: 37.77, lng: -122.42 },
  { id: "lon", name: "London", lat: 51.51, lng: -0.13 },
  { id: "ber", name: "Berlin", lat: 52.52, lng: 13.4 },
  { id: "dxb", name: "Dubai", lat: 25.2, lng: 55.27 },
  { id: "blr", name: "Bengaluru", lat: 12.97, lng: 77.59 },
  { id: "sin", name: "Singapore", lat: 1.35, lng: 103.82 },
  { id: "tyo", name: "Tokyo", lat: 35.68, lng: 139.69 },
  { id: "syd", name: "Sydney", lat: -33.87, lng: 151.21 },
  { id: "sao", name: "São Paulo", lat: -23.55, lng: -46.63 },
  { id: "nbo", name: "Nairobi", lat: -1.29, lng: 36.82 },
  { id: "tor", name: "Toronto", lat: 43.65, lng: -79.38 },
] as const;

export type HubId = (typeof hubs)[number]["id"];

export const arcs: [HubId, HubId][] = [
  ["nyc", "lon"],
  ["sf", "tyo"],
  ["lon", "dxb"],
  ["dxb", "sin"],
  ["sin", "syd"],
  ["nyc", "sao"],
  ["lon", "nbo"],
  ["ber", "blr"],
  ["sf", "nyc"],
  ["tor", "lon"],
  ["blr", "sin"],
  ["dxb", "nbo"],
  ["tyo", "sin"],
  ["sao", "lon"],
];
