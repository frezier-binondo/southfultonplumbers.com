import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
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
import { getServiceBySlug, SERVICES } from "@/data/services";
import { getLocationsForService } from "@/data/location-services";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const cityServicePages = getLocationsForService(service.slug);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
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
    serviceType: service.name,
    provider: {
      "@type": "Plumber",
      name: SITE.brand,
      url: SITE.domain,
    },
    areaServed: ["South Fulton, GA", ...SITE.nearbyMarkets],
    description: service.metaDescription,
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
            <Link href="/services" className="hover:text-white underline underline-offset-4">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-orange-300 font-semibold">{service.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeUp className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-200">
                {service.urgencyBadge}
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                {service.name} in South Fulton, GA
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {service.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <CallNowButton label="Call Now" size="lg" pulse />
                <span className="text-xs sm:text-sm text-sky-200/85">
                  Phone-only dispatch • Serving South Fulton &amp; nearby markets
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src={service.heroImage}
                  alt={service.heroAlt}
                  className="h-72 sm:h-80 w-full object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* MAIN TWO-COLUMN CONTENT */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT ARTICLE BODY */}
          <div className="lg:col-span-8 space-y-10">
            {/* Symptoms & Problem Explanation */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Common {service.name} Symptoms in South Fulton Homes
              </h2>
              {service.problemParagraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}

              <div className="rounded-2xl bg-[#F7F9FB] border border-slate-200/80 p-5 sm:p-6">
                <h3 className="font-heading text-base font-extrabold text-[#0B1F33] flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-[#D9531E]" />
                  <span>Key Warning Signs to Watch For</span>
                </h3>
                <ul className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                  {service.symptoms.map((sym) => (
                    <li key={sym} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#0369A1]" />
                      <span className="leading-relaxed">{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>

            {/* When Professional Help Is Needed */}
            <FadeUp className="rounded-2xl border border-orange-200/80 bg-[#FFF9F5] p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                When Professional {service.shortName} Help Is Needed
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                {service.whenProNeededIntro}
              </p>
              <ul className="space-y-2.5 text-[15px] text-slate-700 pt-1">
                {service.whenProNeededPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#D9531E]" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <CallNowButton label="Call Now for Immediate Guidance" size="md" />
              </div>
            </FadeUp>

            {/* Secondary Photo + Inspection & Options */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <img
                src={service.secondaryImage}
                alt={service.secondaryAlt}
                className="h-64 sm:h-72 w-full object-cover"
              />
              <div className="p-6 sm:p-8 space-y-5">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                  Inspection, Diagnostics &amp; Repair Options
                </h2>
                {service.diagnosticParagraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {service.processSteps.map((step, i) => (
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

            {/* Cost Factors, Prevention & South Fulton Context */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Factors Affecting Scope &amp; Practical Prevention
              </h2>
              {service.costAndPreventionParagraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}

              <div className="rounded-2xl border border-sky-200 bg-[#F0F9FF] p-5 sm:p-6 space-y-3">
                <h3 className="font-heading text-lg font-extrabold text-[#0B1F33] flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-[#0369A1]" />
                  <span>South Fulton Local Service Context</span>
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
                  {service.localContextParagraph}
                </p>
                <div className="pt-2 border-t border-sky-200/70">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0369A1] mb-2">
                    Dedicated {service.name} Pages in Nearby Markets:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cityServicePages.map((cs) => (
                      <Link
                        key={cs.locationSlug}
                        href={`/locations/${cs.locationSlug}/${cs.serviceSlug}`}
                        className="rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0B1F33] hover:border-[#D9531E] hover:bg-[#FFF4EE] hover:text-[#B84214] transition-colors"
                      >
                        {cs.serviceName} in {cs.city} →
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* 5 Internal Links + 1 Authoritative External Link (Underlined + Pop-Out Color) */}
            <ContextualLinksSection
              heading={`Related Services, Nearby Areas & Official ${service.shortName} Guidance`}
              internalLinks={service.internalLinks}
              externalLink={service.externalLink}
            />

            {/* Service FAQs */}
            <FadeUp className="space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                {service.name} FAQs for South Fulton Homeowners
              </h2>
              <FaqAccordion items={service.faqs} />
            </FadeUp>
          </div>

          {/* RIGHT STICKY SIDEBAR */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <CallReadyCard
              title="What to Have Ready When Calling"
              items={service.callerReadyItems}
            />

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-[#0B1F33]">
                <Wrench className="h-5 w-5 text-[#D9531E]" />
                <h3 className="font-heading text-lg font-extrabold">
                  All 9 South Fulton Services
                </h3>
              </div>
              <ul className="space-y-2 text-sm">
                {SERVICES.map((item) => (
                  <li key={item.slug}>
                    {item.slug === service.slug ? (
                      <span className="flex items-center justify-between rounded-xl bg-[#FFF4EE] px-3.5 py-2.5 font-bold text-[#B84214] border border-orange-200">
                        <span>{item.name}</span>
                        <span className="text-xs">Active</span>
                      </span>
                    ) : (
                      <Link
                        href={`/services/${item.slug}`}
                        className="flex items-center justify-between rounded-xl px-3.5 py-2 text-slate-700 hover:bg-slate-100 hover:text-[#0369A1] font-medium transition-colors"
                      >
                        <span>{item.name}</span>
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
                <span>Direct Phone Dispatch</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Have questions before scheduling? Check our{" "}
                <BodyLink href="/faq">10 South Fulton Plumbing FAQs</BodyLink> or view our{" "}
                <BodyLink href="/contact">Contact &amp; Dispatch map</BodyLink>.
              </p>
              <CallNowButton label="Call Now" size="md" className="w-full" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
