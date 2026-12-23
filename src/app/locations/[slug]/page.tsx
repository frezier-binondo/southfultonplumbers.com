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
import { getLocationBySlug, LOCATIONS } from "@/data/locations";
import { getServicesForLocation } from "@/data/location-services";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};
  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: { canonical: `/locations/${location.slug}` },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const cityServices = getServicesForLocation(location.slug);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: location.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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
            <span className="text-orange-300 font-semibold">{location.fullName}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeUp className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-200">
                <MapPin className="h-3.5 w-3.5" />
                <span>Nearby Market Coverage • ZIP {location.zipCodes.join(", ")}</span>
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                Trusted Plumber in {location.fullName}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {location.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <CallNowButton label="Call Now" size="lg" pulse />
                <span className="text-xs sm:text-sm text-sky-200/85">
                  Direct phone dispatch to {location.city} • No lead forms
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src={location.heroImage}
                  alt={location.heroAlt}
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
            {/* Local Overview */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Local Plumbing Service Across {location.fullName}
              </h2>
              {location.localOverviewParagraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4">
                  <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#0369A1]">
                    Key {location.city} Corridors
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                    {location.corridors.map((c) => (
                      <li key={c} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D9531E]" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4">
                  <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#0369A1]">
                    Neighborhoods &amp; Areas Served
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                    {location.neighborhoodHighlights.map((n) => (
                      <li key={n} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D9531E]" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeUp>

            {/* Housing & Pipe Profile */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <img
                src={location.secondaryImage}
                alt={location.secondaryAlt}
                className="h-64 sm:h-72 w-full object-cover"
              />
              <div className="p-6 sm:p-8 space-y-5">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                  Housing Eras, Piping Systems &amp; Soil Realities in {location.city}
                </h2>
                {location.housingAndPipeProfileParagraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}
              </div>
            </FadeUp>

            {/* Common Local Problems */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Most Frequent Plumbing Calls We Solve in {location.fullName}
              </h2>
              <div className="space-y-4">
                {location.commonProblemsList.map((prob) => (
                  <div
                    key={prob.title}
                    className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-5"
                  >
                    <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#0B1F33] flex items-center gap-2">
                      <Wrench className="h-4 w-4 shrink-0 text-[#D9531E]" />
                      <span>{prob.title}</span>
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                      {prob.description}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>

            {/* When Pro Help Is Needed & Service Process */}
            <FadeUp className="rounded-2xl border border-orange-200/80 bg-[#FFF9F5] p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                When to Call a Licensed Plumber in {location.city}
              </h2>
              {location.whenToCallProParagraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
              <div className="pt-2">
                <CallNowButton label="Call Now — Speak With Local Dispatch" size="md" />
              </div>
            </FadeUp>

            {/* Process & Seasonal Prevention */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Our {location.city} Dispatch Process &amp; Seasonal Prevention Tips
              </h2>
              {location.serviceProcessParagraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
              <div className="border-t border-slate-100 pt-5 space-y-4">
                <h3 className="font-heading text-xl font-extrabold text-[#0B1F33]">
                  Year-Round Maintenance Advice for {location.city} Properties
                </h3>
                {location.seasonalAdviceParagraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}
              </div>
            </FadeUp>

            {/* All 9 Unique Local Service Pages for This Market */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1F33]">
                Dedicated Plumbing Service Pages for {location.fullName}
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600">
                Select any specialty below for {location.city}-specific diagnostics, local property scenarios, FAQs, and caller checklists:
              </p>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-sm">
                {cityServices.map((svc) => (
                  <Link
                    key={svc.serviceSlug}
                    href={`/locations/${location.slug}/${svc.serviceSlug}`}
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F7F9FB] p-4 hover:border-[#D9531E] hover:bg-[#FFF4EE] transition-all"
                  >
                    <div className="flex items-start gap-2 font-heading font-bold text-[#0B1F33] group-hover:text-[#B84214]">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#0369A1] group-hover:text-[#D9531E]" />
                      <span>{svc.serviceName} in {location.city}</span>
                    </div>
                    <span className="mt-2 text-xs font-semibold text-[#0369A1] underline decoration-[#D9531E] underline-offset-4">
                      View {location.city} guide →
                    </span>
                  </Link>
                ))}
              </div>
            </FadeUp>

            {/* 5 Internal Links + 1 Authoritative External Link */}
            <ContextualLinksSection
              heading={`Related Services, Adjacent Cities & Official ${location.city} Resources`}
              internalLinks={location.internalLinks}
              externalLink={location.externalLink}
            />

            {/* FAQs */}
            <FadeUp className="space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                {location.fullName} Plumbing FAQs
              </h2>
              <FaqAccordion items={location.faqs} />
            </FadeUp>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <CallReadyCard
              title={`Calling From ${location.city}? Have This Ready`}
              items={location.callerReadyItems}
            />

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-[#0B1F33] font-heading font-extrabold">
                <MapPin className="h-5 w-5 text-[#D9531E]" />
                <h3>Nearby Markets We Serve</h3>
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/locations"
                    className="flex items-center justify-between rounded-xl px-3.5 py-2 text-slate-700 hover:bg-slate-100 font-semibold"
                  >
                    <span>South Fulton, GA (Main Hub)</span>
                    <ChevronRight className="h-4 w-4 opacity-60" />
                  </Link>
                </li>
                {LOCATIONS.map((item) => (
                  <li key={item.slug}>
                    {item.slug === location.slug ? (
                      <span className="flex items-center justify-between rounded-xl bg-[#FFF4EE] px-3.5 py-2.5 font-bold text-[#B84214] border border-orange-200">
                        <span>{item.fullName}</span>
                        <span className="text-xs">Current</span>
                      </span>
                    ) : (
                      <Link
                        href={`/locations/${item.slug}`}
                        className="flex items-center justify-between rounded-xl px-3.5 py-2 text-slate-700 hover:bg-slate-100 hover:text-[#0369A1] font-medium"
                      >
                        <span>{item.fullName}</span>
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
                <span>Fast Phone-Only Service</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Need immediate dispatch in {location.fullName}? Skip online forms—tap Call Now directly from your mobile phone, or view our{" "}
                <BodyLink href="/contact">South Fulton Dispatch Map</BodyLink>.
              </p>
              <a
                href={SITE.phoneHref}
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#D9531E] px-5 py-3 font-heading text-sm font-bold text-white hover:bg-[#B84214] transition-colors"
              >
                Call Now
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
