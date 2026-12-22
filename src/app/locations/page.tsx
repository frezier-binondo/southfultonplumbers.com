import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Compass, MapPin, ShieldCheck, Wrench } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { BodyLink } from "@/components/BodyLink";
import { CallReadyCard } from "@/components/CallReadyCard";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { LOCATIONS } from "@/data/locations";
import { SERVICES } from "@/data/services";
import { EXTERNAL_AUTHORITIES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plumbing Service Areas: South Fulton, GA & 5 Nearby Markets",
  description:
    "Local plumber serving South Fulton, GA (Sandtown, Cascade, Cliftondale, Old National, Cedar Grove) plus Fairburn, Union City, College Park, East Point & Palmetto. Call Now.",
  alternates: { canonical: "/locations" },
};

const SOUTH_FULTON_DISTRICTS = [
  {
    name: "Sandtown & Camp Creek",
    detail:
      "Rapidly growing subdivisions and townhome communities where slab-on-grade hot-water manifolds, high incoming pressure, and aging garage water heaters drive most repair calls.",
  },
  {
    name: "Cascade Road Corridor",
    detail:
      "Mature wooded estates and established brick ranches with deep yard water mains, cast-iron drain transitions, and hardwood root intrusion along older sewer laterals.",
  },
  {
    name: "Cliftondale & Stonewall Tell",
    detail:
      "Two-story family homes featuring attic and garage water heaters, concrete slab supply runs, and long horizontal kitchen drains that benefit from preventive hydro jetting.",
  },
  {
    name: "Old National & Welcome All",
    detail:
      "Dense residential neighborhoods and commercial retail corridors needing fast same-day drain clearing, commercial restroom maintenance, and pressure-reducing valve replacement.",
  },
  {
    name: "Cedar Grove & Rivertown",
    detail:
      "Larger wooded parcels and semi-rural border properties featuring extended buried water service lines, outdoor freeze exposure, and septic-safe mechanical drain cleaning.",
  },
  {
    name: "Red Oak & Fulton Industrial",
    detail:
      "Mix of legacy mid-century residences and busy light-industrial/warehouse suites demanding durable quarter-turn shutoff valves, main sewer diagnostics, and dependable hot water.",
  },
];

export default function LocationsHubPage() {
  return (
    <div>
      {/* HERO */}
      <section className="bg-[#0B1F33] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeUp className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
                South Fulton Hub &amp; 5 Nearby Markets
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                Plumbing Service Areas Around South Fulton, GA
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                From the historic tree-lined streets of East Point and College Park to the growing slab subdivisions of South Fulton, Fairburn, Union City, and the wooded estates of Palmetto, our local phone-dispatched plumbers know southwest Fulton County&apos;s soil, pipes, and building codes firsthand.
              </p>
              <div className="pt-2">
                <CallNowButton label="Call Now — Local Dispatch" size="lg" pulse />
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src="/images/plumber-service-van-hero.jpg"
                  alt="Local plumber ready for dispatch with service van in South Fulton and nearby Georgia cities"
                  className="h-72 sm:h-80 w-full object-cover object-top"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 5 NEARBY MARKET CARDS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeUp className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
            5 Dedicated Nearby Market Guides
          </p>
          <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-extrabold text-[#0B1F33]">
            Explore Our Five Nearby Service Markets
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            Every neighboring municipality around South Fulton has its own construction eras, foundation types, and utility corridors. Select your city below for locally tailored plumbing insights, seasonal care tips, and call-readiness checklists.
          </p>
        </FadeUp>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((loc) => (
            <StaggerItem key={loc.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-[#0369A1]/40 hover:shadow-xl transition-all">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={loc.heroImage}
                    alt={loc.heroAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F33]/90 px-3 py-1 text-xs font-bold text-orange-300">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>ZIP {loc.zipCodes.join(", ")}</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-extrabold text-[#0B1F33] group-hover:text-[#0369A1]">
                    <Link href={`/locations/${loc.slug}`}>Plumber in {loc.fullName}</Link>
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {loc.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {loc.neighborhoodHighlights.slice(0, 3).map((nb) => (
                      <span
                        key={nb}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        {nb}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between pt-4 border-t border-slate-100">
                    <BodyLink href={`/locations/${loc.slug}`} className="text-sm">
                      View {loc.city} Guide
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

      {/* DEEP SOUTH FULTON DISTRICT ANALYSIS (~2000 WORD LOCAL HUB DEPTH) */}
      <section className="bg-white border-y border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <FadeUp className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
                City of South Fulton Local Plumbing Hub
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0B1F33]">
                How Geography, Clay Soil, and Housing Eras Shape Plumbing Across South Fulton
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Stretching from the Chattahoochee River bluffs and Fulton Industrial Boulevard down through Cascade, Sandtown, Cliftondale, Old National, and Cedar Grove, South Fulton is one of Georgia&apos;s largest and most geographically varied municipalities. Unlike uniform master-planned suburbs where every house shares the same decade of construction and identical PVC layouts, South Fulton encompasses historic 1940s farmhouses, classic 1960s and 1970s brick ranches, late-1980s subdivisions with gray polybutylene yard mains, and brand-new multi-bath homes built on expansive slabs.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Understanding those neighborhood differences is what separates accurate first-visit repairs from frustrating repeat callbacks. Along Cascade Road, Welcome All, and Red Oak, mature Piedmont hardwoods routinely send fine roots toward microscopic joints in older clay and cast-iron sewer pipes, making camera-verified{" "}
                <BodyLink href="/services/sewer-line-repair">sewer line repair in South Fulton</BodyLink>{" "}
                and high-pressure{" "}
                <BodyLink href="/services/hydro-jetting">hydro jetting</BodyLink>{" "}
                critical whenever ground-floor tubs gurgle after heavy spring storms. Over in Cliftondale, Camp Creek, and Stonewall Tell, concrete slab foundations resting on shifting Georgia red clay place long-term abrasion stress on buried hot-water copper runs—causing warm floor spots and unexplained water bill spikes that call for pinpoint{" "}
                <BodyLink href="/services/leak-detection">hidden leak detection</BodyLink>{" "}
                and foundation-safe{" "}
                <BodyLink href="/services/slab-leak-repair">slab leak repair</BodyLink>.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Water pressure across South Fulton&apos;s rolling hills also shifts markedly between ridge-top neighborhoods and lower valley streets near creeks. Whenever an older pressure-reducing valve (PRV) wears out, incoming municipal pressure can climb past 85 to 110 PSI overnight—straining washing machine hoses, hammering interior copper elbows, and tripping temperature-pressure relief valves on garage or attic water heaters. Checking static house pressure during every{" "}
                <BodyLink href="/services/plumbing-repair">plumbing repair</BodyLink>{" "}
                or{" "}
                <BodyLink href="/services/water-heater-repair">water heater repair</BodyLink>{" "}
                visit catches high-pressure damage before a weekend rupture floods finished ceilings.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Homeowners tracking public water infrastructure alerts, boil-water notices, or county sewer conservation guidance across South Fulton and neighboring municipalities can check official regional notices through{" "}
                <BodyLink href={EXTERNAL_AUTHORITIES.fultonWater.href} external>
                  {EXTERNAL_AUTHORITIES.fultonWater.label}
                </BodyLink>
                , and any outdoor excavation near buried yard mains or sewer laterals follows mandatory utility-marking protocols through the{" "}
                <BodyLink href={EXTERNAL_AUTHORITIES.georgia811.href} external>
                  {EXTERNAL_AUTHORITIES.georgia811.label}
                </BodyLink>
                .
              </p>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5 space-y-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <img
                  src="/images/stocked-plumbing-van-street.jpg"
                  alt="Stocked South Fulton Plumbers service van organized for residential dispatch"
                  className="h-64 w-full object-cover"
                />
              </div>
              <div className="rounded-2xl border border-sky-200 bg-[#F0F9FF] p-6 space-y-3">
                <div className="flex items-center gap-2 font-heading font-extrabold text-[#0B1F33]">
                  <Compass className="h-5 w-5 text-[#0369A1]" />
                  <span>Regional Routing Corridors</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-700">
                  Our dispatchers route service vehicles daily along Camp Creek Parkway, I-285 West, I-85 South, South Fulton Parkway, Cascade Road, Old National Highway, Roosevelt Highway (US-29), and Highway 74—enabling rapid arrival across South Fulton,{" "}
                  <BodyLink href="/locations/fairburn-ga">Fairburn</BodyLink>,{" "}
                  <BodyLink href="/locations/union-city-ga">Union City</BodyLink>,{" "}
                  <BodyLink href="/locations/college-park-ga">College Park</BodyLink>,{" "}
                  <BodyLink href="/locations/east-point-ga">East Point</BodyLink>, and{" "}
                  <BodyLink href="/locations/palmetto-ga">Palmetto</BodyLink>.
                </p>
              </div>
            </FadeUp>
          </div>

          {/* SOUTH FULTON NEIGHBORHOOD MATRIX */}
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
              South Fulton Districts We Serve Every Day
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
              Every district inside the City of South Fulton brings distinct lot sizes, foundation styles, and pipe maintenance priorities.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SOUTH_FULTON_DISTRICTS.map((dist) => (
                <div
                  key={dist.name}
                  className="rounded-2xl border border-slate-200 bg-[#F7F9FB] p-6"
                >
                  <div className="flex items-center gap-2 text-[#0B1F33] font-heading font-extrabold text-lg">
                    <MapPin className="h-5 w-5 shrink-0 text-[#D9531E]" />
                    <h3>{dist.name}</h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {dist.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* REGIONAL COMPARISON & CALL-READY GUIDANCE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <FadeUp className="lg:col-span-7 space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                When to Call a Local Plumber Across Southwest Fulton County
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Whether your home sits on a historic pier-and-beam crawlspace in East Point or College Park, a 1990s slab lot in Union City or Fairburn, or a wooded multi-acre parcel in Palmetto or Cedar Grove, acting early prevents minor leaks and sluggish drains from turning into structural emergencies. Never ignore recurring multi-fixture drain gurgling, rusty first-draw tap water, unexplained jumps in monthly water consumption, or moisture rings collecting in a water heater drain pan.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Because South Fulton Plumbers is strictly phone-only, tapping <strong className="text-[#0B1F33]">Call Now</strong> puts you in touch directly with local dispatch rather than leaving your urgent request sitting in a web form queue. Our technicians carry commercial augers, acoustic leak sensors, pressure gauges, brass ball valves, and common water heater components so emergencies stabilize cleanly on the first visit.
              </p>

              <div className="rounded-2xl border border-slate-200 bg-[#F7F9FB] p-6">
                <h3 className="font-heading text-lg font-extrabold text-[#0B1F33] flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-[#D9531E]" />
                  <span>Full Service Coverage Across All Six Markets</span>
                </h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {SERVICES.map((svc) => (
                    <div key={svc.slug} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0369A1]" />
                      <BodyLink href={`/services/${svc.slug}`}>{svc.name}</BodyLink>
                    </div>
                  ))}
                </div>
              </div>

              {/* REGIONAL INFRASTRUCTURE & HOUSING COMPARISON */}
              <div className="space-y-4 pt-2">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                  Comparing Plumbing Realities Across Our Five Nearby Markets
                </h2>
                <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  Although South Fulton and its five surrounding municipalities sit within a compact fifteen-mile radius of southwest Metro Atlanta, each city carries noticeably different plumbing priorities. Understanding those local nuances before a technician ever pulls into your driveway cuts diagnostic time and prevents mismatched replacement parts.
                </p>
                <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  In{" "}
                  <BodyLink href="/locations/east-point-ga">East Point, GA</BodyLink> and{" "}
                  <BodyLink href="/locations/college-park-ga">College Park, GA</BodyLink>, historic 1920s–1960s bungalows and Craftsman homes dominate older residential blocks. Pier-and-beam crawlspaces make under-house supply and drain inspection cleaner than concrete slabs, yet legacy galvanized iron water pipes frequently restrict shower flow while original clay and cast-iron sewer laterals fight aggressive hardwood root intrusion. Renovated homes in Jefferson Park, Colonial Hills, and Historic College Park also benefit enormously from upgrading stiff gate shutoffs to brass ball valves and adding accessible exterior two-way sewer cleanouts.
                </p>
                <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  Moving south along I-85 and Highway 74 into{" "}
                  <BodyLink href="/locations/union-city-ga">Union City, GA</BodyLink> and{" "}
                  <BodyLink href="/locations/fairburn-ga">Fairburn, GA</BodyLink>, the housing profile shifts strongly toward 1980s–2020s slab-on-grade subdivisions, townhomes, and commercial retail or logistics corridors. Here, high incoming municipal water pressure, aging gray polybutylene supply transitions in 1980s–1990s homes, concrete slab hot-water leaks, and garage or attic water heater replacements top the daily call sheet. Ensuring every home maintains a working pressure-reducing valve set around 55–65 PSI alongside a properly pre-charged thermal expansion tank prevents sudden fixture failures and slab abrasion.
                </p>
                <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  Finally, properties stretching southwest into{" "}
                  <BodyLink href="/locations/palmetto-ga">Palmetto, GA</BodyLink> and South Fulton&apos;s own Cedar Grove and Chattahoochee Hills borders sit on larger rolling lots with long buried water service lines—sometimes exceeding 150 to 250 feet from roadside meter to foundation. Longer yard runs, mixed public sewer versus private septic drainage, and open rural wind exposure during January cold snaps mean non-invasive underground leak pinpointing, frost-free outdoor spigots, and septic-safe mechanical drain cleaning keep households protected year-round.
                </p>
                <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  No matter which community you call home, knowing how to locate your main water shutoff valve and checking your curbside water meter once each season puts you firmly in control. If water pressure suddenly drops across the house, a water bill jumps unexpectedly, or multiple fixtures gurgle after a storm, tap Call Now to speak directly with South Fulton Plumbers dispatch—zero forms, honest on-site diagnostics, and code-compliant workmanship across all six local markets.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5 space-y-5">
              <CallReadyCard
                title="What Callers Across Our Service Area Should Have Ready"
                items={[
                  "City, street address, subdivision name, and any gate code for entry",
                  "Whether water is actively leaking or shut off at a fixture or main valve",
                  "Foundation style (concrete slab, crawlspace, or basement) and utility room location",
                  "Whether the home connects to county/city sewer or a private septic system",
                  "Urgency level: active flooding/backup right now vs. prompt daytime scheduling",
                ]}
              />
              <div className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#0369A1] mt-0.5" />
                <p className="text-sm text-slate-600 leading-relaxed">
                  Want to check service boundaries visually? View our live interactive South Fulton map on the{" "}
                  <BodyLink href="/contact">Contact &amp; Dispatch page</BodyLink>{" "}
                  or scroll directly to the visible map in the footer below.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
