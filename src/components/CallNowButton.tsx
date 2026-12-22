import React from "react";
import { PhoneCall } from "lucide-react";
import { SITE } from "@/lib/site";

interface CallNowButtonProps {
  label?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "dark" | "outline";
  pulse?: boolean;
  className?: string;
}

export function CallNowButton({
  label = SITE.ctaLabel,
  size = "md",
  variant = "primary",
  pulse = false,
  className = "",
}: CallNowButtonProps) {
  const sizes = {
    sm: "px-4 py-2 text-sm gap-2",
    md: "px-6 py-3 text-base gap-2.5",
    lg: "px-8 py-4 text-lg gap-3",
  };

  const variants = {
    primary:
      "bg-[#D9531E] hover:bg-[#B84214] text-white shadow-lg shadow-orange-900/20 border border-orange-400/30",
    dark: "bg-[#0B1F33] hover:bg-[#132F4C] text-white shadow-lg shadow-slate-900/20 border border-slate-700",
    outline:
      "bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm",
  };

  return (
    <a
      href={SITE.phoneHref}
      aria-label="Call Now to speak with South Fulton Plumbers"
      className={`inline-flex items-center justify-center rounded-xl font-heading font-bold tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9531E] ${sizes[size]} ${variants[variant]} ${pulse ? "cta-pulse" : ""} ${className}`}
    >
      <PhoneCall className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
