import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Calendar, CheckCircle2, Clock } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { BodyLink } from "@/components/BodyLink";
import { CallReadyCard } from "@/components/CallReadyCard";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { BLOG_POSTS } from "@/data/blog";
import { EXTERNAL_AUTHORITIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plumbing Tips & Advice | South Fulton Plumbers Blog",
  description:
    "Explore practical plumbing guides, leak prevention advice, drain maintenance tips, and water heater comparisons for homeowners in South Fulton, GA. Call Now for help.",
  alternates: { canonical: "/blog" },
};

export default function BlogHubPage() {
  return (
    <div>
      {/* HERO */}
      <section className="bg-[#0B1F33] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeUp className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-200">
                <BookOpen className="h-3.5 w-3.5" />
                <span>South Fulton Homeowner Resource Library</span>
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                Plumbing Tips, Diagnostics &amp; Local Guides
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                Straightforward, safety-first guidance written specifically for South Fulton, GA homeowners—covering burst pipe emergency response, hidden leak detection, drain maintenance, water heater choices, and sewer inspection warnings.
              </p>
              <div className="pt-2">
                <CallNowButton label="Call Now — Speak With a Plumber" size="md" pulse />
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src="/images/plumber-homeowner-kitchen.jpg"
                  alt="South Fulton plumber reviewing residential plumbing maintenance advice with a homeowner"
                  className="h-72 sm:h-80 w-full object-cover object-top"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 6 ILLUSTRATED BLOG POSTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeUp className="max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0B1F33]">
            Latest Plumbing Articles for South Fulton Homeowners
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            Every guide answers real homeowner questions directly, explains when DIY checks stop and licensed diagnosis begins, and lists exactly what to have ready if you need to call for service.
          </p>
        </FadeUp>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <StaggerItem key={post.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-[#0369A1]/40 hover:shadow-xl transition-all">
                <Link href={`/blog/${post.slug}`} className="block relative h-52 overflow-hidden">
                  <img
                    src={post.heroImage}
                    alt={post.heroAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-lg bg-[#0B1F33]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-300">
                    {post.category}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.publishedDate}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-extrabold text-[#0B1F33] group-hover:text-[#0369A1] leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-3 flex-1 text-sm text-slate-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <BodyLink href={`/blog/${post.slug}`} className="text-sm">
                      Read Complete Guide →
                    </BodyLink>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* SEASONAL SOUTH FULTON MAINTENANCE HANDBOOK (~1000 WORDS TOTAL ON BLOG HUB) */}
      <section className="bg-white border-y border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <FadeUp className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E]">
                Year-Round Local Plumbing Handbook
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Four-Season Preventive Maintenance for South Fulton, GA Homes
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Preventive plumbing habits do not require specialized tools or weekend-long projects—just five minutes of attentive observation each season. Across South Fulton, Fairburn, Union City, College Park, East Point, and Palmetto, the biggest plumbing emergencies almost always trace back to predictable weather and wear cycles that homeowners can catch months in advance.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                <strong>Winter Freeze Readiness (November–February):</strong> North Georgia stays mild enough that exposed crawlspace copper runs, garage utility lines, and exterior hose bibs often go unprotected until an overnight 18-degree snap strikes. Disconnect every outdoor garden hose before November ends, install insulated faucet covers, close crawlspace foundation vents, and locate your main shutoff valve before freezing weather arrives. If a pipe does split during a cold night, our{" "}
                <BodyLink href="/services/emergency-plumbing">24/7 emergency plumbing dispatch</BodyLink>{" "}
                walks you through safe pressure relief immediately.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                <strong>Spring Rain &amp; Sewer Checks (March–May):</strong> Heavy spring thunderstorms saturate Georgia red clay soils around residential foundations, exposing hairline cracks in older sewer laterals and overwhelming partially blocked main drains. Watch for slow ground-floor showers or bubbling toilets right after heavy rain, and schedule a video camera check through our{" "}
                <BodyLink href="/services/sewer-line-repair">sewer line repair</BodyLink>{" "}
                or{" "}
                <BodyLink href="/services/drain-cleaning">drain cleaning</BodyLink>{" "}
                specialists before roots or grease cause an indoor backup.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                <strong>Summer Water Usage &amp; Leak Audits (June–August):</strong> High summer irrigation and guest laundry make hidden leaks easy to miss on autopay water bills. Once mid-summer, run a five-minute curbside water meter test with every tap closed and check under kitchen and vanity cabinets with a flashlight. Catching a slow supply drip early keeps you ahead of costly{" "}
                <BodyLink href="/services/leak-detection">hidden leak detection</BodyLink>{" "}
                or foundation{" "}
                <BodyLink href="/services/slab-leak-repair">slab leak repair</BodyLink>.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                <strong>Fall Water Heater &amp; Pressure Checkup (September–October):</strong> Before colder incoming groundwater makes water heaters work harder all winter, flush a few gallons of mineral sediment from your tank drain valve, check static house water pressure (aiming for 50–65 PSI), and inspect the drain pan for rust flakes. Whether you live in central South Fulton or nearby{" "}
                <BodyLink href="/locations/fairburn-ga">Fairburn, GA</BodyLink>{" "}
                and{" "}
                <BodyLink href="/locations/east-point-ga">East Point, GA</BodyLink>, you can also verify federal water-efficiency and maintenance recommendations through the{" "}
                <BodyLink href={EXTERNAL_AUTHORITIES.doeWaterHeating.href} external>
                  {EXTERNAL_AUTHORITIES.doeWaterHeating.label}
                </BodyLink>
                .
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                <strong>Smart Habit: Document Your Home&apos;s Plumbing Map Before an Emergency:</strong> Take ten minutes on a calm weekend to label your main water shutoff valve with a bright tag, note the installation year printed on your water heater&apos;s serial plate, confirm where your exterior sewer cleanout cap sits in the yard, and save a quick note listing whether your home sits on a concrete slab or crawlspace. When a sudden pipe split, cold shower, or main-line backup happens at midnight, having those simple facts ready lets you communicate cleanly with dispatch on a single phone call—cutting response delays and protecting floors, cabinets, and foundation slabs across your South Fulton property.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Have a plumbing question not covered in the six articles above? Browse our{" "}
                <BodyLink href="/faq">10 South Fulton Plumbing FAQs</BodyLink>{" "}
                or call directly via our{" "}
                <BodyLink href="/contact">phone-only dispatch page</BodyLink>{" "}
                whenever you need licensed on-site troubleshooting.
              </p>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-[#F7F9FB] p-6 space-y-3">
                <h3 className="font-heading text-lg font-extrabold text-[#0B1F33]">
                  Quick 5-Minute Home Plumbing Audit
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {[
                    "Confirm your main water shutoff turns smoothly without leaking",
                    "Test toilet tanks with food coloring for silent flapper waste",
                    "Inspect washing machine hoses for bulges or cracked rubber",
                    "Listen for rumbling noises or damp drain pans around your water heater",
                    "Keep cooking grease and wipes completely out of kitchen and bath drains",
                  ].map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#D9531E]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <CallReadyCard
                title="Need Help Applying These Steps?"
                subtitle="Reading a guide while water is actively dripping? Stop troubleshooting and speak directly with South Fulton dispatch right now."
                items={[
                  "Your South Fulton or nearby market address",
                  "Exact fixture, pipe, or water heater symptom",
                  "Whether water is shut off or actively leaking",
                ]}
              />
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
