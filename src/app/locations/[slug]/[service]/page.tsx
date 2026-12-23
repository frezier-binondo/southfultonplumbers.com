import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { BodyLink } from "@/components/BodyLink";
import { CallReadyCard } from "@/components/CallReadyCard";
import { ContextualLinksSection } from "@/components/ContextualLinksSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FadeUp } from "@/components/MotionPrimitives";
import {
  ALL_LOCATION_SERVICES,
  getLocationService,
  getLocationsForService,
  getServicesForLocation,
} from "@/data/location-services";
import { getLocationBySlug } from "@/data/locations";
import { getServiceBySlug } from "@/data/services";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return ALL_LOCATION_SERVICES.map((item) => ({
    slug: item.locationSlug,
    service: item.serviceSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; service: string }>;
}): Promise<Metadata> {
  const { slug, service } = await params;
  const pageData = getLocationService(slug, service);
  if (!pageData) return {};
  return {
    title: pageData.metaTitle,
    description: pageData.metaDescription,
    alternates: { canonical: `/locations/${pageData.locationSlug}/${pageData.serviceSlug}` },
  };
}

export default async function LocationServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string; service: string }>;
}) {
  const { slug, service } = await params;
  const pageData = getLocationService(slug, service);
  const location = getLocationBySlug(slug);
  const coreService = getServiceBySlug(service);

  if (!pageData || !location || !coreService) {
    notFound();
  }

  const cityServices = getServicesForLocation(slug);
  const otherCityPages = getLocationsForService(service).filter(
    (item) => item.locationSlug !== slug
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pageData.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${pageData.serviceName} in ${pageData.fullName}`,
    provider: {
      "@type": "Plumber",
      name: SITE.brand,
      url: SITE.domain,
    },
    areaServed: pageData.fullName,
    description: pageData.metaDescription,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.domain}/` },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE.domain}/locations` },
      {
        "@type": "ListItem",
        position: 3,
        name: pageData.fullName,
        item: `${SITE.domain}/locations/${pageData.locationSlug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: pageData.serviceName,
        item: `${SITE.domain}/locations/${pageData.locationSlug}/${pageData.serviceSlug}`,
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* HERO */}
      <section className="bg-[#0B1F33] text-white py-12 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-sky-200/80 mb-5"
          >
            <Link href="/" className="hover:text-white underline underline-offset-4">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/locations" className="hover:text-white underline underline-offset-4">
              Locations
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/locations/${pageData.locationSlug}`}
              className="hover:text-white underline underline-offset-4"
            >
              {pageData.fullName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-orange-300 font-semibold">{pageData.serviceName}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeUp className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-200">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{pageData.fullName} • ZIP {location.zipCodes.join(", ")}</span>
                </span>
                <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-200">
                  {coreService.urgencyBadge}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                {pageData.serviceName} in {pageData.fullName}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {pageData.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <CallNowButton label="Call Now" size="lg" pulse />
                <span className="text-xs sm:text-sm text-sky-200/85">
                  Direct phone dispatch to {pageData.city} • Zero lead forms
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src={pageData.heroImage}
                  alt={pageData.heroAlt}
                  className="h-72 sm:h-80 w-full object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT BODY */}
          <div className="lg:col-span-8 space-y-10">
            {/* Local Intro & Property Scenarios */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Local {pageData.serviceName} Solutions for {pageData.fullName} Properties
              </h2>
              {pageData.localIntro.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}

              <div className="pt-2 space-y-4">
                <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#0B1F33]">
                  Common {pageData.serviceName} Scenarios Across {pageData.city}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {pageData.propertyScenarios.map((sc) => (
                    <div
                      key={sc.title}
                      className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4"
                    >
                      <h4 className="font-heading text-base font-extrabold text-[#0B1F33] flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 mt-1 shrink-0 text-[#D9531E]" />
                        <span>{sc.title}</span>
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {sc.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>

            {/* Secondary Image + Diagnostic & Work Process */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <img
                src={pageData.secondaryImage}
                alt={pageData.secondaryAlt}
                className="h-64 sm:h-72 w-full object-cover object-top"
              />
              <div className="p-6 sm:p-8 space-y-5">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                  Inspection, Diagnosis &amp; Repair Process in {pageData.city}
                </h2>
                {pageData.diagnosticAndProcess.map((p) => (
                  <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {coreService.processSteps.map((step, i) => (
                    <div
                      key={step.title}
                      className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4"
                    >
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#D9531E]">
                        Step 0{i + 1}
                      </span>
                      <h3 className="mt-1 font-heading text-base font-bold text-[#0B1F33]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>

            {/* Prevention, Scope Factors & Local Neighborhoods */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Scope Factors, Prevention &amp; {pageData.city} Property Care
              </h2>
              {pageData.preventionAndConsiderations.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}

              <div className="rounded-2xl border border-sky-200 bg-[#F0F9FF] p-5 sm:p-6 space-y-3">
                <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#0B1F33] flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-[#0369A1]" />
                  <span>{pageData.fullName} Corridors &amp; Neighborhoods Covered</span>
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Our licensed plumbers dispatch daily across{" "}
                  <strong>{location.neighborhoodHighlights.join(", ")}</strong> and key corridors including{" "}
                  <strong>{location.corridors.join(", ")}</strong>.
                </p>
                <div className="pt-1">
                  <CallNowButton label={`Call Now — ${pageData.city} Dispatch`} size="sm" />
                </div>
              </div>
            </FadeUp>

            {/* 5 Internal Links + 1 Authoritative External Link */}
            <ContextualLinksSection
              heading={`Related ${pageData.city} Services, Nearby Cities & Official Guidance`}
              internalLinks={pageData.internalLinks}
              externalLink={pageData.externalLink}
            />

            {/* Local FAQs */}
            <FadeUp className="space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                {pageData.serviceName} FAQs for {pageData.fullName}
              </h2>
              <FaqAccordion items={pageData.faqs} />
            </FadeUp>
          </div>

          {/* RIGHT STICKY SIDEBAR */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <CallReadyCard
              title={`Calling About ${pageData.serviceName} in ${pageData.city}?`}
              items={pageData.callerReadyItems}
            />

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-[#0B1F33] font-heading font-extrabold">
                <Wrench className="h-5 w-5 text-[#D9531E]" />
                <h3>All 9 Services in {pageData.city}</h3>
              </div>
              <ul className="space-y-1.5 text-sm">
                {cityServices.map((item) => (
                  <li key={item.serviceSlug}>
                    {item.serviceSlug === pageData.serviceSlug ? (
                      <span className="flex items-center justify-between rounded-xl bg-[#FFF4EE] px-3.5 py-2.5 font-bold text-[#B84214] border border-orange-200">
                        <span>{item.serviceName}</span>
                        <span className="text-xs">Active</span>
                      </span>
                    ) : (
                      <Link
                        href={`/locations/${pageData.locationSlug}/${item.serviceSlug}`}
                        className="flex items-center justify-between rounded-xl px-3.5 py-2 text-slate-700 hover:bg-slate-100 hover:text-[#0369A1] font-medium transition-colors"
                      >
                        <span>{item.serviceName}</span>
                        <ChevronRight className="h-4 w-4 opacity-60" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-[#0B1F33] font-heading font-extrabold">
                <ShieldCheck className="h-5 w-5 text-[#0369A1]" />
                <span>{pageData.serviceName} in Nearby Cities</span>
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <BodyLink href={`/services/${pageData.serviceSlug}`}>
                    {pageData.serviceName} in South Fulton, GA
                  </BodyLink>
                </li>
                {otherCityPages.map((other) => (
                  <li key={other.locationSlug}>
                    <BodyLink href={`/locations/${other.locationSlug}/${other.serviceSlug}`}>
                      {other.serviceName} in {other.fullName}
                    </BodyLink>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
