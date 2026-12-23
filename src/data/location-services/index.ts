import { LocationServicePageData } from "./types";
import { FAIRBURN_SERVICES } from "./fairburn";
import { UNION_CITY_SERVICES } from "./union-city";
import { COLLEGE_PARK_SERVICES } from "./college-park";
import { EAST_POINT_SERVICES } from "./east-point";
import { PALMETTO_SERVICES } from "./palmetto";

export type { LocationServicePageData } from "./types";

export const ALL_LOCATION_SERVICES: LocationServicePageData[] = [
  ...FAIRBURN_SERVICES,
  ...UNION_CITY_SERVICES,
  ...COLLEGE_PARK_SERVICES,
  ...EAST_POINT_SERVICES,
  ...PALMETTO_SERVICES,
];

export function getLocationService(
  locationSlug: string,
  serviceSlug: string
): LocationServicePageData | undefined {
  return ALL_LOCATION_SERVICES.find(
    (item) =>
      item.locationSlug === locationSlug && item.serviceSlug === serviceSlug
  );
}

export function getServicesForLocation(
  locationSlug: string
): LocationServicePageData[] {
  return ALL_LOCATION_SERVICES.filter(
    (item) => item.locationSlug === locationSlug
  );
}

export function getLocationsForService(
  serviceSlug: string
): LocationServicePageData[] {
  return ALL_LOCATION_SERVICES.filter(
    (item) => item.serviceSlug === serviceSlug
  );
}
