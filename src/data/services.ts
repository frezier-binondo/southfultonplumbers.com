import { ServiceItem } from "./service-types";
import { SERVICES_PART_1 } from "./services-part1";
import { SERVICES_PART_2 } from "./services-part2";
import { SERVICES_PART_3 } from "./services-part3";

export type { ServiceItem, InlineLinkRef, ExternalRef, ServiceFAQ } from "./service-types";

export const SERVICES: ServiceItem[] = [
  ...SERVICES_PART_1,
  ...SERVICES_PART_2,
  ...SERVICES_PART_3,
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
