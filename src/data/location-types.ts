import { ExternalRef, InlineLinkRef, ServiceFAQ } from "./service-types";

export interface LocationItem {
  slug: string;
  city: string;
  state: string;
  fullName: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  tagline: string;
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  corridors: string[];
  neighborhoodHighlights: string[];
  zipCodes: string[];
  summary: string;
  localOverviewParagraphs: string[];
  housingAndPipeProfileParagraphs: string[];
  commonProblemsList: { title: string; description: string }[];
  whenToCallProParagraphs: string[];
  callerReadyItems: string[];
  serviceProcessParagraphs: string[];
  seasonalAdviceParagraphs: string[];
  internalLinks: InlineLinkRef[];
  externalLink: ExternalRef;
  faqs: ServiceFAQ[];
}
