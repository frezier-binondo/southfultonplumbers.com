import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-[#0B1F33]";
  const subColor = variant === "light" ? "text-sky-200/80" : "text-slate-500";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#D9531E] to-[#B84214] shadow-md shadow-orange-950/25 ring-1 ring-white/20">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <path
            d="M12 2.5C12 2.5 6 9.2 6 14.1C6 17.5 8.7 20.2 12 20.2C15.3 20.2 18 17.5 18 14.1C18 9.2 12 2.5 12 2.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="rgba(255,255,255,0.16)"
          />
          <path
            d="M9.8 14.6C9.8 15.8 10.8 16.8 12 16.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-heading text-base sm:text-lg font-extrabold tracking-tight ${titleColor}`}>
          South Fulton Plumbers
        </span>
        <span className={`text-[11px] font-medium tracking-wide uppercase mt-0.5 ${subColor}`}>
          South Fulton, GA • Phone Dispatch
        </span>
      </span>
    </span>
  );
}
