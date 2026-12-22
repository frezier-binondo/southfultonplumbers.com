import type { Metadata } from "next";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { BodyLink } from "@/components/BodyLink";
import { CallReadyCard } from "@/components/CallReadyCard";
import { FadeUp } from "@/components/MotionPrimitives";
import { EXTERNAL_AUTHORITIES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact a Plumber in South Fulton, GA | Direct Phone Dispatch | South Fulton Plumbers",
  description:
    "Phone-only plumbing dispatch in South Fulton, GA. No lead forms—tap Call Now for emergency leaks, drain cleaning, sewer lines, and water heaters, plus our live service map.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div>
      {/* HERO — PHONE-ONLY DISPATCH (NO LEAD FORMS) */}
      <section className="bg-[#0B1F33] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeUp className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-200">
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Phone-Only Dispatch • Zero Lead Forms</span>
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                Contact South Fulton Plumbers Directly by Phone
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                We intentionally do not use web contact forms. When a pipe is leaking, a main drain is backing up, or your water heater fails, calling directly connects you straight to local dispatch for immediate shutoff advice and rapid scheduling across South Fulton, GA and nearby cities.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <CallNowButton label="Call Now — Connect to Dispatch" size="lg" pulse />
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src="/images/plumber-homeowner-kitchen.jpg"
                  alt="Friendly South Fulton Plumbers technician greeting a local homeowner"
                  className="h-72 sm:h-80 w-full object-cover object-top"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* DISPATCH DETAILS + CALL-READY CHECKLIST + MAP */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: HOW CALLING WORKS & EMERGENCY TRIAGE */}
          <div className="lg:col-span-7 space-y-8">
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Why Direct Calling Gets Your Plumbing Fixed Faster
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Online lead forms slow down urgent home repairs—creating endless back-and-forth emails while moisture continues soaking drywall or a blocked kitchen sink halts family meals. A two-minute phone conversation lets our dispatcher confirm exact symptoms, advise you on shutting off a fixture stop or main house valve safely, and ensure the arriving truck carries matching valves, cabling gear, or water heater components.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl border border-orange-200 bg-[#FFF4EE] p-5 space-y-2">
                  <div className="flex items-center gap-2 font-heading font-extrabold text-[#B84214]">
                    <AlertTriangle className="h-5 w-5 shrink-0" />
                    <span>Urgent Emergency Calls</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Burst supply pipes, ceiling leaks, sewage backups, seized shutoffs, or rupturing water heaters receive priority 24/7 phone triage and rapid local routing.
                  </p>
                </div>

                <div className="rounded-2xl border border-sky-200 bg-[#F0F9FF] p-5 space-y-2">
                  <div className="flex items-center gap-2 font-heading font-extrabold text-[#0369A1]">
                    <Clock className="h-5 w-5 shrink-0" />
                    <span>Scheduled Service Calls</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Slow drains, dripping faucets, running toilets, pressure checks, sewer camera inspections, and planned water heater replacements are booked cleanly Mon–Sat.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F7F9FB] p-5 space-y-3">
                <h3 className="font-heading text-lg font-extrabold text-[#0B1F33] flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#0369A1]" />
                  <span>Direct Dispatch Standards</span>
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#D9531E]" />
                    <span><strong>Dispatch Hours:</strong> {SITE.hours}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#D9531E]" />
                    <span><strong>Primary Hub:</strong> City of South Fulton, GA (Sandtown, Cascade, Cliftondale, Old National, Cedar Grove, Red Oak)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#D9531E]" />
                    <span><strong>Nearby Markets:</strong> Fairburn, Union City, College Park, East Point, and Palmetto, GA</span>
                  </li>
                </ul>
              </div>
            </FadeUp>

            {/* 5+ Internal Links + 1 External Authority Link */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B1F33]">
                Quick Links Before You Call
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                Review specific service scopes for{" "}
                <BodyLink href="/services/emergency-plumbing">emergency plumbing</BodyLink>,{" "}
                <BodyLink href="/services/plumbing-repair">general plumbing repair</BodyLink>,{" "}
                <BodyLink href="/services/drain-cleaning">drain cleaning</BodyLink>,{" "}
                <BodyLink href="/services/leak-detection">hidden leak detection</BodyLink>, or explore nearby dispatch guides for{" "}
                <BodyLink href="/locations/fairburn-ga">Fairburn, GA</BodyLink> and{" "}
                <BodyLink href="/locations/college-park-ga">College Park, GA</BodyLink>.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                If you suspect a public street water main break outside your private curbside meter box, check official county water emergency notices at{" "}
                <BodyLink href={EXTERNAL_AUTHORITIES.fultonWater.href} external>
                  {EXTERNAL_AUTHORITIES.fultonWater.label}
                </BodyLink>
                .
              </p>
            </FadeUp>
          </div>

          {/* RIGHT: WHAT CALLERS SHOULD HAVE READY */}
          <div className="lg:col-span-5">
            <CallReadyCard
              title="Have These 5 Details Ready When You Call"
              subtitle="No forms to type on a tiny mobile screen—just glance through this checklist and tap Call Now."
              items={[
                "Your street address, city (South Fulton or nearby market), and any subdivision gate code",
                "Whether water is actively leaking right now and if your shutoff valve is closed",
                "Exact problem location (kitchen, upstairs bath, garage, crawlspace, basement, or yard)",
                "Water heater fuel type (gas vs. electric) or drain symptoms (single sink vs. multiple fixtures)",
                "Whether standing water is close to electrical panels or gas appliances",
              ]}
            />
          </div>
        </div>

        {/* FULL-WIDTH INTERACTIVE MAP SECTION */}
        <FadeUp className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#D9531E] flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                <span>South Fulton, GA Coverage Map</span>
              </p>
              <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-extrabold text-[#0B1F33]">
                Service Area Centered on South Fulton, GA
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE.mapShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="body-link inline-flex items-center gap-1.5 text-sm"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <CallNowButton label="Call Now" size="sm" />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-inner">
            <iframe
              title="South Fulton Plumbers Location Map — South Fulton, GA"
              src={SITE.mapEmbedUrl}
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full"
            />
          </div>
        </FadeUp>
      </section>
    </div>
  );
}
