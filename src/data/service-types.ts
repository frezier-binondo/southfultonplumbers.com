export interface InlineLinkRef {
  label: string;
  href: string;
}

export interface ExternalRef {
  label: string;
  href: string;
  contextSentence: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  tagline: string;
  urgencyBadge: string;
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  summary: string;
  symptoms: string[];
  problemParagraphs: string[];
  whenProNeededIntro: string;
  whenProNeededPoints: string[];
  callerReadyItems: string[];
  diagnosticParagraphs: string[];
  processSteps: { title: string; detail: string }[];
  costAndPreventionParagraphs: string[];
  localContextParagraph: string;
  internalLinks: InlineLinkRef[];
  externalLink: ExternalRef;
  faqs: ServiceFAQ[];
}
