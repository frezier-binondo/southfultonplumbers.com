import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { BodyLink } from "@/components/BodyLink";
import { CallReadyCard } from "@/components/CallReadyCard";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { BLOG_POSTS } from "@/data/blog";
import { EXTERNAL_AUTHORITIES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plumbing Services in South Fulton, GA",
  description:
    "Reliable plumbing services in South Fulton, GA. Phone-only dispatch for emergency plumbing, drain cleaning, hydro jetting, leak detection, slab leaks, sewer lines, and water heaters. Call Now.",
  alternates: { canonical: "/" },
};

const HOME_CALL_READY = [
  "Your South Fulton street address and nearest cross street or subdivision (e.g., Cascade, Sandtown, Cliftondale, Old National, or Cedar Grove)",
  "Whether water is actively spraying, dripping, or backing up—and whether you have closed the fixture or main shutoff valve",
  "Foundation type (concrete slab, crawlspace, or basement) and which rooms or fixtures are affected",
  "For water heater trouble: gas vs. electric fuel type, tank or tankless style, and approximate age if known",
  "For drain or sewer clogs: whether multiple drains are gurgling and if an exterior cleanout cap is visible",
];

const HOME_FAQS = [
  {
    question: "How quickly can I speak with someone about a plumbing leak in South Fulton?",
    answer:
      "Immediately. South Fulton Plumbers is strictly phone-only—we do not route urgent leaks through web forms or delayed email queues. Tap Call Now to connect straight with dispatch, get shutoff guidance, and arrange rapid service.",
  },
  {
    question: "Do you handle both older crawlspace homes and newer concrete slab houses in South Fulton?",
    answer:
      "Yes. Our licensed technicians service every residential layout across South Fulton—from 1950s–1970s brick ranches and crawlspace piping near Cascade Road and Red Oak to modern slab-on-grade subdivisions in Cliftondale, Stonewall Tell, and Fairburn.",
  },
  {
    question: "What plumbing problems should never wait until next week?",
    answer:
      "Burst supply pipes, active ceiling or wall drips, warm slab floor spots with a spinning water meter, raw sewage backing up into ground-floor showers or tubs, and leaking water heater tanks require immediate phone triage to prevent structural and mold damage.",
  },
  {
    question: "Which nearby cities outside South Fulton do you cover?",
    answer:
      "Alongside all South Fulton districts, we dispatch directly into five neighboring markets: Fairburn, Union City, College Park, East Point, and Palmetto, GA.",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative bg-[#0B1F33] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,83,30,0.24),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(3,105,161,0.28),transparent_52%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <FadeUp className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-200">
                <span className="h-2 w-2 rounded-full bg-[#F97316] animate-pulse" />
                <span>24/7 Phone-Only Plumbing Dispatch • South Fulton, GA</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white">
                Dependable Plumbing Services in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-[#F97316] to-amber-300">
                  South Fulton, GA
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                When a pipe bursts behind drywall, a main sewer backs up during a Georgia downpour, or your water heater quits before sunrise, you do not have time to wait on a web contact form. Tap <strong className="text-white">Call Now</strong> to connect directly with local plumbing dispatch for clear triage, code-compliant repairs, and clean workmanship across South Fulton and nearby communities.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                <CallNowButton label="Call Now — Speak With Dispatch" size="lg" pulse />
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/8 px-6 py-4 font-heading text-base font-bold text-white hover:bg-white/15 transition-colors"
                >
                  <span>Explore 9 Core Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/12 text-sm text-sky-100/90">
                <div className="flex items-center gap-2.5">
                  <PhoneCall className="h-4 w-4 text-[#F97316] shrink-0" />
                  <span>Direct phone dispatch—zero forms</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#F97316] shrink-0" />
                  <span>Clear diagnosis before work begins</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#F97316] shrink-0" />
                  <span>Emergency &amp; scheduled service</span>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-black/40">
                <img
                  src="/images/plumber-service-van-hero.jpg"
                  alt="Smiling licensed plumber standing beside a South Fulton Plumbers service van"
                  className="h-[320px] sm:h-[420px] w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071524]/90 via-[#071524]/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
                    Serving South Fulton &amp; 5 Nearby Markets
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-white">
                    Sandtown • Cascade • Cliftondale • Old National • Cedar Grove • Fairburn • Union City
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* LOCAL PROBLEM OVERVIEW (SOUTH FULTON CONTEXT) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <FadeUp className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
              Built for South Fulton Homes &amp; Infrastructure
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0B1F33]">
              Why South Fulton Plumbing Systems Face Unique Local Stress
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              Incorporated across more than 85 square miles of southwest Fulton County, the City of South Fulton brings together remarkably varied residential architecture. Along established corridors in Cascade, Sandtown, Welcome All, and Red Oak, mid-century brick ranches and crawlspace homes rely on legacy copper, galvanized steel, and cast-iron drain piping that has weathered five or six decades of Piedmont humidity and seasonal shifts. Meanwhile, newer family neighborhoods across Cliftondale, Stonewall Tell, Camp Creek, and Cedar Grove are built predominantly on poured concrete slabs with manifold copper or PEX supply tubing buried beneath foundations and yards.
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              Two regional forces accelerate plumbing wear across every South Fulton zip code: expansive Georgia red clay and fluctuating municipal water pressure. Heavy spring rainstorms followed by hot August dry spells cause clay soils to swell and contract around buried service mains and sewer laterals, opening subtle hairline fractures that invite mature oak and sweetgum roots straight into household waste pipes. At the same time, aging pressure-reducing valves (PRVs) frequently let incoming street pressure climb above 80 PSI—hammering interior pipes, wearing down toilet fill valves, and stressing hot-water lines beneath concrete floors until homeowners suddenly need{" "}
              <BodyLink href="/services/slab-leak-repair">slab leak repair in South Fulton</BodyLink>{" "}
              or{" "}
              <BodyLink href="/services/leak-detection">non-invasive plumbing leak detection</BodyLink>.
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              Because South Fulton Plumbers operates exclusively through rapid phone dispatch, homeowners dealing with sudden water loss, sluggish main drains, or lukewarm showers never waste precious minutes filling out multi-step online lead forms. One tap connects you directly to knowledgeable dispatchers who understand local subdivisions, help you shut down water safely while help is en route, and send a stocked truck equipped for everything from{" "}
              <BodyLink href="/services/emergency-plumbing">24/7 emergency plumbing</BodyLink>{" "}
              to{" "}
              <BodyLink href="/services/water-heater-installation">code-compliant water heater installation</BodyLink>.
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              When underground yard lines or main sewer laterals require excavation on private property, safety always comes first: Georgia law mandates locating buried gas, electric, and communications utilities before digging through the{" "}
              <BodyLink href={EXTERNAL_AUTHORITIES.georgia811.href} external>
                {EXTERNAL_AUTHORITIES.georgia811.label}
              </BodyLink>
              . For homeowners upgrading aging fixtures to lower monthly Fulton County utility bills, we also recommend reviewing water-efficiency benchmarks published by the{" "}
              <BodyLink href={EXTERNAL_AUTHORITIES.epaWaterSense.href} external>
                {EXTERNAL_AUTHORITIES.epaWaterSense.label}
              </BodyLink>
              .
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              Beyond emergencies, proactive plumbing maintenance pays steady dividends for South Fulton property owners. Flushing sediment from storage water heaters annually, replacing stiff multi-turn gate valves with smooth quarter-turn brass ball valves, verifying static pressure with a calibrated gauge, and scoping older sewer laterals before mature roots invade joints protect hardwood flooring, finished basements, and resale value alike. Whether you live near Camp Creek Marketplace, along quiet wooded acreage off Rivertown Road, or in an established brick ranch near Cascade, our diagnostic-first approach focuses on durable Georgia-code repairs rather than short-lived quick patches.
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
              <img
                src="/images/plumber-homeowner-kitchen.jpg"
                alt="Friendly South Fulton plumber consulting with a homeowner in a bright modern kitchen"
                className="h-64 w-full object-cover object-top"
              />
              <div className="p-6 space-y-4">
                <h3 className="font-heading text-xl font-extrabold text-[#0B1F33]">
                  How Phone-Only Plumbing Service Protects Your Home
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#D9531E]" />
                    <span><strong>Immediate Voice Triage:</strong> Get clear valve-shutoff steps right on the call before water spreads across flooring.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#D9531E]" />
                    <span><strong>Right Truck, First Trip:</strong> Confirming fuel type, foundation style, and symptoms ensures we bring the right tools and fittings.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#D9531E]" />
                    <span><strong>Honest On-Site Scope:</strong> We inspect the true root cause first and explain repair vs. replacement options cleanly before starting work.</span>
                  </li>
                </ul>
                <CallNowButton label="Call Now" size="md" className="w-full" />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 9 CORE PLUMBING SERVICE SILOS */}
      <section className="bg-white border-y border-slate-200/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
              9 Core South Fulton Plumbing Silos
            </p>
            <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-extrabold text-[#0B1F33]">
              Complete Residential &amp; Light-Commercial Plumbing Solutions
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600">
              Every service silo below has a dedicated local guide explaining warning signs, diagnostic methods, prevention tips, and what to have ready when you call. Explore individual specialties or jump directly to our full{" "}
              <BodyLink href="/services">South Fulton plumbing services overview</BodyLink>.
            </p>
          </FadeUp>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <StaggerItem key={svc.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F9FB] transition-all duration-200 hover:-translate-y-1 hover:border-[#0369A1]/40 hover:bg-white hover:shadow-xl hover:shadow-slate-900/8">
                  <div className="relative h-48 overflow-hidden bg-slate-200">
                    <img
                      src={svc.heroImage}
                      alt={svc.heroAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#0B1F33]/90 px-3 py-1 text-[11px] font-bold text-orange-300 backdrop-blur-sm">
                      {svc.urgencyBadge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-xl font-extrabold text-[#0B1F33] group-hover:text-[#0369A1] transition-colors">
                      <Link href={`/services/${svc.slug}`}>{svc.name}</Link>
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                      {svc.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4">
                      <BodyLink href={`/services/${svc.slug}`} className="text-sm">
                        Read {svc.shortName} Guide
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
        </div>
      </section>

      {/* WHEN PROFESSIONAL HELP IS NEEDED */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <FadeUp className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
              <img
                src="/images/emergency-burst-pipe-repair.jpg"
                alt="Emergency plumber tightening a leaking copper pipe near a main shutoff valve"
                className="h-[340px] sm:h-[400px] w-full object-cover"
              />
            </div>
          </FadeUp>

          <FadeUp delay={0.08} className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
              Know When to Stop DIY &amp; Call a Licensed Plumber
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0B1F33]">
              When Professional Plumbing Help Is Truly Needed
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              Many minor household tasks—such as unscrewing a clogged faucet aerator, clearing hair from a top shower screen, or resetting a tripped garbage disposal overload button—are completely safe for South Fulton homeowners to handle on their own. However, pressurized domestic supply lines, concealed drain stacks, natural gas water heaters, and underground sewer laterals leave very little margin for trial and error.
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              Pouring caustic chemical drain openers into standing sink water can warp PVC glue joints and corrode older metal traps, while wrenching forcefully on a stuck 30-year-old shutoff valve often shears the brass stem inside the wall and unleashes full city water pressure into your hallway. Calling early for{" "}
              <BodyLink href="/services/drain-cleaning">mechanical drain cleaning</BodyLink>{" "}
              or{" "}
              <BodyLink href="/services/plumbing-repair">licensed plumbing repair</BodyLink>{" "}
              almost always costs far less than repairing soaked subflooring and collapsed ceilings later.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-orange-200 bg-[#FFF4EE] p-5">
                <div className="flex items-center gap-2 text-[#B84214] font-heading font-extrabold text-base">
                  <AlertTriangle className="h-5 w-5 shrink-0" />
                  <span>Call Immediately (Urgent)</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li>• Active burst pipe, ceiling drip, or flooded garage</li>
                  <li>• Raw sewage rising into tubs, showers, or floor drains</li>
                  <li>• Main shutoff valve jammed or leaking during a pipe break</li>
                  <li>• Leaking water heater tank near gas lines or electrical circuits</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-sky-200 bg-[#F0F9FF] p-5">
                <div className="flex items-center gap-2 text-[#0369A1] font-heading font-extrabold text-base">
                  <Wrench className="h-5 w-5 shrink-0" />
                  <span>Schedule Promptly (Same-Day / Next-Day)</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li>• Unexplained water bill spikes or slowly spinning water meter</li>
                  <li>• Warm floor patches on tile or carpeted concrete slabs</li>
                  <li>• Recurring kitchen or laundry clogs returning every few weeks</li>
                  <li>• Lukewarm showers, rumbling tanks, or low whole-home pressure</li>
                </ul>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CALL-READY CHECKLIST + STEP-BY-STEP PHONE DISPATCH */}
      <section className="bg-slate-100/90 border-y border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <FadeUp className="lg:col-span-7">
              <CallReadyCard
                title="What Callers Should Have Ready Before Dialing"
                subtitle="Because this is a fast, phone-only plumbing service, taking 30 seconds to gather these five details lets us triage your emergency immediately and arrive prepared."
                items={HOME_CALL_READY}
              />
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
                  Simple 4-Step Service Experience
                </p>
                <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                  What Happens After You Tap Call Now
                </h2>
              </div>

              <div className="space-y-4">
                {[
                  {
                    step: "01",
                    title: "Direct Phone Triage",
                    desc: "Speak straight to local South Fulton dispatch—share your symptoms and get safe shutoff instructions on the spot.",
                  },
                  {
                    step: "02",
                    title: "Targeted On-Site Diagnostics",
                    desc: "Your plumber checks static pressure, tests valves, or runs acoustic leak sensors and sewer cameras to confirm the exact cause.",
                  },
                  {
                    step: "03",
                    title: "Clear Repair Options",
                    desc: "Before permanent work starts, we walk through straightforward repair vs. replacement choices with zero guesswork.",
                  },
                  {
                    step: "04",
                    title: "Code-Compliant Repair & Proof",
                    desc: "Every repaired pipe, drain, or water heater is pressure- and flow-tested thoroughly before we clean up and depart.",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F33] font-heading text-sm font-extrabold text-orange-300">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0B1F33]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* SERVICE AREAS & 5 NEARBY MARKETS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <FadeUp className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
              Local Coverage Across Southwest Metro Atlanta
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0B1F33]">
              Serving South Fulton &amp; Five Neighboring Communities
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              Our service area centers right on the City of South Fulton—spanning Camp Creek Parkway, Cascade Road, Fulton Industrial, Old National Highway, Cliftondale, Sandtown, Welcome All, and Cedar Grove—and extends cleanly across five immediate neighboring markets. Whether you own a slab-foundation family residence in{" "}
              <BodyLink href="/locations/fairburn-ga">Fairburn, GA</BodyLink>, manage a busy property in{" "}
              <BodyLink href="/locations/union-city-ga">Union City, GA</BodyLink>, care for a historic Craftsman bungalow in{" "}
              <BodyLink href="/locations/college-park-ga">College Park, GA</BodyLink> or{" "}
              <BodyLink href="/locations/east-point-ga">East Point, GA</BodyLink>, or maintain a spacious lot in{" "}
              <BodyLink href="/locations/palmetto-ga">Palmetto, GA</BodyLink>, our licensed technicians know your neighborhood&apos;s exact housing stock and water/sewer layout.
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              Explore our full{" "}
              <BodyLink href="/locations">South Fulton &amp; nearby locations directory</BodyLink>{" "}
              to read community-specific pipe profiles, seasonal advice, and dispatch readiness checklists for your city.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-[#0B1F33] hover:border-[#D9531E] hover:bg-[#FFF4EE] hover:text-[#B84214] transition-all shadow-sm"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#D9531E]" />
                  <span>{loc.fullName}</span>
                </Link>
              ))}
              <Link
                href="/locations"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#0B1F33] px-4 py-3 text-sm font-bold text-white hover:bg-[#132F4C] transition-colors"
              >
                <span>All Areas →</span>
              </Link>
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
              <img
                src="/images/stocked-plumbing-van-street.jpg"
                alt="Fully stocked South Fulton Plumbers service van parked on a residential neighborhood street"
                className="h-72 sm:h-80 w-full object-cover"
              />
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-heading text-lg font-extrabold text-[#0B1F33]">
                    Need a Plumber Nearby Right Now?
                  </p>
                  <p className="text-sm text-slate-600">
                    Fast mobile calling across South Fulton, Fairburn, Union City, College Park, East Point &amp; Palmetto.
                  </p>
                </div>
                <CallNowButton label="Call Now" size="md" className="shrink-0" />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* FEATURED PLUMBING GUIDES (BLOG PREVIEW) */}
      <section className="bg-white border-y border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
                Practical Homeowner Resources
              </p>
              <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-extrabold text-[#0B1F33]">
                South Fulton Plumbing Tips &amp; Prevention Guides
              </h2>
            </div>
            <BodyLink href="/blog" className="text-sm sm:text-base">
              Browse all plumbing articles →
            </BodyLink>
          </div>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <StaggerItem key={post.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F9FB] hover:bg-white hover:shadow-lg transition-all">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={post.heroImage}
                      alt={post.heroAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D9531E]">
                      {post.category} • {post.readTime}
                    </span>
                    <h3 className="mt-2 font-heading text-lg font-extrabold text-[#0B1F33] group-hover:text-[#0369A1]">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm text-slate-600 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-200/80">
                      <BodyLink href={`/blog/${post.slug}`} className="text-sm">
                        Read Full Guide
                      </BodyLink>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* QUICK FAQS + FINAL CALL BAND */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <FadeUp className="lg:col-span-4 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
              Straightforward Answers
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
              Common Questions From South Fulton Callers
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
              Still wondering about shutoff valves, water heater sizing, or sewer responsibility? View all 10 detailed answers on our{" "}
              <BodyLink href="/faq">South Fulton Plumbing FAQ page</BodyLink>{" "}
              or review dispatch expectations on our{" "}
              <BodyLink href="/contact">Contact &amp; Dispatch page</BodyLink>.
            </p>
            <div className="pt-2">
              <CallNowButton label="Call Now" size="md" pulse />
            </div>
          </FadeUp>

          <div className="lg:col-span-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* BOTTOM CONVERSION BANNER */}
      <section className="bg-gradient-to-r from-[#0B1F33] via-[#132F4C] to-[#0B1F33] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 rounded-3xl border border-white/15 bg-white/5 p-8 sm:p-10 backdrop-blur-sm">
            <div className="max-w-2xl space-y-2.5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                Dealing With a Leak, Clog, or Cold Water Heater in South Fulton?
              </h2>
              <p className="text-sky-100/90 text-sm sm:text-base leading-relaxed">
                Skip slow forms and connect directly with local South Fulton plumbing dispatch. Have your street address and shutoff status ready and tap Call Now from your phone.
              </p>
            </div>
            <div className="shrink-0">
              <CallNowButton label="Call Now" size="lg" pulse />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
