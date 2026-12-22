import { LocationItem } from "./location-types";
import { LOCATIONS_PART_1 } from "./locations-part1";
import { LOCATIONS_PART_2 } from "./locations-part2";

export type { LocationItem } from "./location-types";

export const LOCATIONS: LocationItem[] = [
  ...LOCATIONS_PART_1,
  ...LOCATIONS_PART_2,
];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return LOCATIONS.find((loc) => loc.slug === slug);
}
