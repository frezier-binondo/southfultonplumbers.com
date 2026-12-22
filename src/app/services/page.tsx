import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { BodyLink } from "@/components/BodyLink";
import { CallReadyCard } from "@/components/CallReadyCard";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { SERVICES } from "@/data/services";
import { EXTERNAL_AUTHORITIES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plumbing Services in South Fulton, GA",
  description:
    "Explore all 9 plumbing services in South Fulton, GA: emergency plumbing, plumbing repair, drain cleaning, hydro jetting, sewer lines, leak detection, slab leaks, and water heaters. Call Now.",
  alternates: { canonical: "/services" },
};

export default function ServicesHubPage() {
  return (
    <div>
      {/* HERO */}
      <section className="bg-[#0B1F33] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeUp className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
                9 Dedicated Plumbing Service Silos
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                Plumbing Services in South Fulton, GA
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                From urgent burst-pipe stabilization and non-invasive concrete slab leak detection to high-pressure hydro jetting and code-compliant water heater replacements, South Fulton Plumbers delivers focused diagnostic craftsmanship across nine core specialties.
              </p>
              <div className="pt-2">
                <CallNowButton label="Call Now — Direct Phone Dispatch" size="lg" pulse />
              </div>
            </FadeUp>
            <FadeUp delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src="/images/copper-pipe-soldering.jpg"
                  alt="Licensed South Fulton plumber soldering residential copper water piping cleanly"
                  className="h-72 sm:h-80 w-full object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 9 SERVICE SILOS DIRECTORY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeUp className="max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0B1F33]">
            Choose Your Plumbing Specialty
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            Each specialty page below explains common South Fulton symptoms, when DIY stops and licensed help is needed, what to have ready before calling, diagnostic steps, and practical maintenance advice—without fluff or copy-paste filler.
          </p>
        </FadeUp>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc, idx) => (
            <StaggerItem key={svc.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-[#0369A1]/40 hover:shadow-xl transition-all">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={svc.heroImage}
                    alt={svc.heroAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-lg bg-[#0B1F33]/90 px-2.5 py-1 text-xs font-extrabold text-orange-300">
                    0{idx + 1} • {svc.urgencyBadge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-extrabold text-[#0B1F33] group-hover:text-[#0369A1]">
                    <Link href={`/services/${svc.slug}`}>{svc.name}</Link>
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {svc.tagline}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    {svc.symptoms.slice(0, 2).map((sym) => (
                      <li key={sym} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#D9531E]" />
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between pt-4 border-t border-slate-100">
                    <BodyLink href={`/services/${svc.slug}`} className="text-sm">
                      Explore {svc.shortName}
                    </BodyLink>
                    <a
                      href={SITE.phoneHref}
                      className="text-xs font-extrabold uppercase tracking-wider text-[#D9531E] hover:text-[#B84214]"
                    >
                      Call Now →
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* LOCALLY OPTIMIZED SILO OVERVIEW COPY (~1000 WORDS TOTAL ON PAGE) */}
      <section className="bg-white border-y border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <FadeUp className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
                How Our Plumbing Silos Work Together
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Diagnosing the Real Cause Across Supply, Drainage, and Hot Water
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Residential plumbing problems rarely happen in isolation. A homeowner calling about a constantly dripping water heater relief valve often assumes the heater itself has failed—yet a simple static pressure check frequently reveals a worn pressure-reducing valve pushing 105 PSI through every pipe in the home. In the same way, a kitchen sink that clogs every three weeks might seem like a minor trap obstruction until diagnostic scoping exposes thick congealed grease lining twenty feet of horizontal under-slab waste pipe.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                That is why our nine core silos interlock seamlessly. When an active burst pipe or overflowing drain demands immediate stabilization, our{" "}
                <BodyLink href="/services/emergency-plumbing">emergency plumbing team</BodyLink>{" "}
                isolates the hazard cleanly first. If subtle clues like a spinning curbside meter or warm tile floor suggest concealed water loss, we shift to{" "}
                <BodyLink href="/services/leak-detection">non-invasive leak detection</BodyLink>{" "}
                and{" "}
                <BodyLink href="/services/slab-leak-repair">foundation-safe slab leak repair</BodyLink>{" "}
                instead of blind demolition. For persistent drain and underground waste failures, we match the tool precisely to the pipe condition—ranging from{" "}
                <BodyLink href="/services/drain-cleaning">mechanical drain cleaning</BodyLink>{" "}
                and{" "}
                <BodyLink href="/services/hydro-jetting">360-degree hydro jetting</BodyLink>{" "}
                through camera-verified{" "}
                <BodyLink href="/services/sewer-line-repair">sewer line repair</BodyLink>.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Across South Fulton&apos;s diverse districts—and extending directly into nearby markets including{" "}
                <BodyLink href="/locations/fairburn-ga">Fairburn</BodyLink>,{" "}
                <BodyLink href="/locations/union-city-ga">Union City</BodyLink>, and{" "}
                <BodyLink href="/locations/college-park-ga">College Park</BodyLink>—our licensed technicians maintain Georgia plumbing code standards on every repair, valve upgrade, and replacement. Homeowners comparing modern high-efficiency replacement tanks or condensing tankless systems can review verified federal energy performance standards through the{" "}
                <BodyLink href={EXTERNAL_AUTHORITIES.energyStarWaterHeaters.href} external>
                  {EXTERNAL_AUTHORITIES.energyStarWaterHeaters.label}
                </BodyLink>{" "}
                before calling to size their installation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <div className="rounded-2xl border border-slate-200 bg-[#F7F9FB] p-5">
                  <ShieldCheck className="h-6 w-6 text-[#0369A1]" />
                  <h3 className="mt-2.5 font-heading text-base font-extrabold text-[#0B1F33]">
                    No Unsupported Flat-Rate Gimmicks
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    Every home&apos;s pipe material, valve access, and code updates differ. We inspect on site first, explain exact scope clearly, and never surprise you after the fact.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-[#F7F9FB] p-5">
                  <Wrench className="h-6 w-6 text-[#D9531E]" />
                  <h3 className="mt-2.5 font-heading text-base font-extrabold text-[#0B1F33]">
                    Built for Mobile Phone-Only Speed
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    Skip contact forms and email waitlists. Tap Call Now from any page to talk directly with local South Fulton dispatch and get clear next steps in minutes.
                  </p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5 space-y-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-md">
                <img
                  src="/images/stocked-plumbing-van-street.jpg"
                  alt="Stocked residential plumbing service van loaded with copper piping, PEX coils, and repair tools"
                  className="h-60 w-full object-cover"
                />
              </div>
              <CallReadyCard
                title="Before You Call Dispatch"
                items={[
                  "Your South Fulton or nearby city street address and neighborhood",
                  "Whether water is actively leaking or shut off at a valve",
                  "Affected fixtures, rooms, or water heater fuel type (gas vs. electric)",
                  "Any recent drain chemicals poured or past repairs on the same line",
                  "Best daytime or urgent arrival window for access",
                ]}
              />
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
