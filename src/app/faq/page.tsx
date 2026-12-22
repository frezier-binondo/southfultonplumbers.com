import type { Metadata } from "next";
import { HelpCircle, ShieldCheck } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { BodyLink } from "@/components/BodyLink";
import { CallReadyCard } from "@/components/CallReadyCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FadeUp } from "@/components/MotionPrimitives";
import { MAIN_FAQS } from "@/data/faqs";
import { EXTERNAL_AUTHORITIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plumbing FAQs in South Fulton, GA | 10 Common Questions | South Fulton Plumbers",
  description:
    "Read 10 clear answers to common South Fulton, GA plumbing questions: phone-only dispatch, shutoff valves, slab leaks, drain cleaning vs. hydro jetting, and water heaters. Call Now.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: MAIN_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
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
      <section className="bg-[#0B1F33] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeUp className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-200">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>10 Clear Answers for South Fulton Homeowners</span>
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                South Fulton Plumbing Frequently Asked Questions
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                Quick, plain-English answers covering phone-only dispatch, locating your main shutoff valve, emergency vs. scheduled plumbing calls, slab leak reroutes, sewer responsibility, and water heater options.
              </p>
              <div className="pt-2">
                <CallNowButton label="Call Now — Ask Dispatch Directly" size="md" pulse />
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src="/images/bathroom-vanity-faucet-repair.jpg"
                  alt="Licensed plumber installing and inspecting a modern marble bathroom sink faucet and drain trap"
                  className="h-72 sm:h-80 w-full object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 10 FAQS + CALL-READY SIDEBAR */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-8">
            <FadeUp className="space-y-3">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                10 Essential South Fulton Plumbing Questions &amp; Answers
              </h2>
              <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                Tap any question below to expand the complete answer. If your situation involves active spraying water, raw sewage backup, or a leaking water heater pan, do not keep reading—tap Call Now immediately for live triage.
              </p>
            </FadeUp>

            <FaqAccordion items={MAIN_FAQS} />

            {/* 5+ Internal Links & 1 External Authority Link in Body Copy */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B1F33]">
                Explore Related South Fulton Plumbing Pages &amp; Official Standards
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Looking for deeper troubleshooting on a specific issue? Review our dedicated guides for{" "}
                <BodyLink href="/services/emergency-plumbing">24/7 emergency plumbing</BodyLink>,{" "}
                <BodyLink href="/services/slab-leak-repair">concrete slab leak repair</BodyLink>,{" "}
                <BodyLink href="/services/hydro-jetting">high-pressure hydro jetting</BodyLink>, and{" "}
                <BodyLink href="/services/water-heater-repair">water heater troubleshooting</BodyLink>, or check city-specific coverage across{" "}
                <BodyLink href="/locations/fairburn-ga">Fairburn, GA</BodyLink> and{" "}
                <BodyLink href="/locations/union-city-ga">Union City, GA</BodyLink>.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                For federal household leak-check checklists and water-saving fixture ratings, refer to the official{" "}
                <BodyLink href={EXTERNAL_AUTHORITIES.epaWaterSense.href} external>
                  {EXTERNAL_AUTHORITIES.epaWaterSense.label}
                </BodyLink>
                .
              </p>
            </FadeUp>
          </div>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <CallReadyCard
              title="Ready to Speak With a Plumber?"
              items={[
                "Your South Fulton, Fairburn, Union City, College Park, East Point, or Palmetto street address",
                "Whether water is currently shut off or actively leaking",
                "Which fixtures, drains, or hot-water appliances are affected",
                "Slab, crawlspace, or basement foundation access notes",
                "Best immediate or scheduled arrival window",
              ]}
            />

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-[#0B1F33] font-heading font-extrabold">
                <ShieldCheck className="h-5 w-5 text-[#0369A1]" />
                <span>Need Dispatch Details?</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Visit our{" "}
                <BodyLink href="/contact">Contact &amp; Dispatch page</BodyLink>{" "}
                to see our interactive South Fulton service map and step-by-step phone triage overview—with zero web forms to fill out.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
