import { ExternalRef, InlineLinkRef, ServiceFAQ } from "./service-types";

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  heroImage: string;
  heroAlt: string;
  excerpt: string;
  introParagraphs: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  whenProNeeded: string;
  callerReadyList: string[];
  internalLinks: InlineLinkRef[];
  externalLink: ExternalRef;
  faqs: ServiceFAQ[];
}
