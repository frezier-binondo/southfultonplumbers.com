import React from "react";
import { BodyLink } from "./BodyLink";
import { ExternalRef, InlineLinkRef } from "@/data/service-types";

export function ContextualLinksSection({
  heading = "Related Plumbing Services, Nearby Markets & Official Resources",
  internalLinks,
  externalLink,
}: {
  heading?: string;
  internalLinks: InlineLinkRef[];
  externalLink: ExternalRef;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B1F33]">
        {heading}
      </h2>
      <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-700">
        Plumbing systems work together across supply, drainage, and hot-water heating. Homeowners in South Fulton frequently combine this service with{" "}
        {internalLinks.map((link, idx) => (
          <React.Fragment key={link.href + link.label}>
            <BodyLink href={link.href}>{link.label}</BodyLink>
            {idx < internalLinks.length - 2
              ? ", "
              : idx === internalLinks.length - 2
              ? ", and "
              : "."}
          </React.Fragment>
        ))}{" "}
        Exploring related guides helps you spot connected symptoms early before you call.
      </p>

      <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-700">
        {externalLink.contextSentence}{" "}
        <BodyLink href={externalLink.href} external>
          {externalLink.label}
        </BodyLink>
        .
      </p>
    </section>
  );
}
