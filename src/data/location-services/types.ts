import { ExternalRef, InlineLinkRef, ServiceFAQ } from "../service-types";

export interface LocationServicePageData {
  locationSlug: string;
  serviceSlug: string;
  city: string;
  fullName: string;
  serviceName: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  localIntro: string[];
  propertyScenarios: { title: string; detail: string }[];
  diagnosticAndProcess: string[];
  preventionAndConsiderations: string[];
  callerReadyItems: string[];
  internalLinks: InlineLinkRef[];
  externalLink: ExternalRef;
  faqs: ServiceFAQ[];
}
