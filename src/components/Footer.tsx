import React from "react";
import Link from "next/link";
import { MapPin, Clock, ExternalLink, ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { CallNowButton } from "./CallNowButton";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";

export function Footer() {
  return (
    <footer className="bg-[#071524] text-slate-300 border-t border-white/10 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Phone-Only CTA Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="South Fulton Plumbers Home">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300/90">
              Fast, phone-only plumbing dispatch serving homeowners and local properties across South Fulton, GA and nearby Fulton County communities. No slow web forms—tap Call Now to speak directly with local plumbing support.
            </p>
            <div className="space-y-2.5 text-sm text-slate-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>Serving South Fulton, Fairburn, Union City, College Park, East Point &amp; Palmetto, GA</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 mt-0.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>{SITE.hours}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>Code-compliant diagnostics, clean repairs &amp; clear scope before work begins</span>
              </p>
            </div>
            <div className="pt-2">
              <CallNowButton label="Call Now" size="md" pulse />
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
              Core Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-slate-300 hover:text-[#F97316] underline decoration-white/20 hover:decoration-[#F97316] underline-offset-4 transition-colors"
                  >
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas & Quick Links Column */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
                Nearby Markets
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/locations"
                    className="text-slate-300 hover:text-[#F97316] underline decoration-white/20 hover:decoration-[#F97316] underline-offset-4 transition-colors"
                  >
                    South Fulton, GA Hub
                  </Link>
                </li>
                {LOCATIONS.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="text-slate-300 hover:text-[#F97316] underline decoration-white/20 hover:decoration-[#F97316] underline-offset-4 transition-colors"
                    >
                      {loc.fullName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-3">
                Explore
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/blog" className="text-slate-300 hover:text-[#F97316] underline decoration-white/20 underline-offset-4">
                    Plumbing Blog
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-slate-300 hover:text-[#F97316] underline decoration-white/20 underline-offset-4">
                    Plumbing FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-slate-300 hover:text-[#F97316] underline decoration-white/20 underline-offset-4">
                    Contact &amp; Dispatch
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Visible Footer Map Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                South Fulton, GA Service Map
              </h2>
              <a
                href={SITE.mapShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="body-link-dark inline-flex items-center gap-1 text-xs"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-xl">
              <iframe
                title="South Fulton Plumbers Service Area Map — South Fulton, GA"
                src={SITE.mapEmbedUrl}
                width="100%"
                height="245"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
              />
            </div>
            <p className="mt-2.5 text-xs text-slate-400">
              Interactive coverage centered on South Fulton, GA (33.6576° N, 84.6270° W) with direct routing across Fairburn, Union City, College Park, East Point, and Palmetto.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {SITE.brand}. Local Plumbing Services in South Fulton, GA.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/sitemap.xml" className="hover:text-white underline underline-offset-4">
              Sitemap
            </Link>
            <Link href="/robots.txt" className="hover:text-white underline underline-offset-4">
              Robots.txt
            </Link>
            <a
              href={SITE.mapShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              Google Maps Location
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
