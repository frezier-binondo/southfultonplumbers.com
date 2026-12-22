import React from "react";
import { ClipboardCheck, PhoneCall } from "lucide-react";
import { CallNowButton } from "./CallNowButton";

export function CallReadyCard({
  title = "What to Have Ready Before You Call",
  subtitle = "Phone-only dispatch keeps response fast. Sharing these quick details lets our dispatcher advise on immediate safety steps and send the right plumbing truck.",
  items,
}: {
  title?: string;
  subtitle?: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-sky-200/80 bg-gradient-to-br from-[#0B1F33] to-[#132F4C] p-6 sm:p-8 text-white shadow-xl shadow-slate-900/15">
      <div className="flex items-start gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D9531E]/20 text-[#F97316] ring-1 ring-orange-400/30">
          <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-white">
            {title}
          </h3>
          <p className="mt-1.5 text-sm sm:text-[15px] text-sky-100/85 leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-100">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4 border-t border-white/15 pt-6">
        <CallNowButton label="Call Now" size="md" pulse />
        <p className="flex items-center gap-2 text-xs sm:text-sm text-sky-200/85">
          <PhoneCall className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
          <span>Direct phone dispatch • No web forms or inbox waits</span>
        </p>
      </div>
    </div>
  );
}
