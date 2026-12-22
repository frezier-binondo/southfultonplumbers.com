import React from "react";
import { PhoneCall } from "lucide-react";
import { SITE } from "@/lib/site";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-orange-400/30 bg-[#0B1F33]/98 px-4 py-2.5 shadow-2xl shadow-black/40 backdrop-blur-md md:hidden">
      <a
        href={SITE.phoneHref}
        aria-label="Call Now for South Fulton Plumbers"
        className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#D9531E] px-5 py-3 font-heading text-base font-extrabold text-white shadow-lg active:scale-[0.99] transition-transform"
      >
        <PhoneCall className="h-5 w-5 animate-pulse" aria-hidden="true" />
        <span>Call Now • South Fulton Dispatch</span>
      </a>
    </div>
  );
}
