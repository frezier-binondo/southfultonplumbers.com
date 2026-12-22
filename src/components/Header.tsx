"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { CallNowButton } from "./CallNowButton";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMenu: "services" as const },
  { label: "Locations", href: "/locations", hasMenu: "locations" as const },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "locations" | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1F33]/95 backdrop-blur-md shadow-lg shadow-slate-950/20">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="South Fulton Plumbers Home" className="shrink-0">
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            if (item.hasMenu) {
              const menuKey = item.hasMenu;
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(menuKey)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-white/12 text-white underline decoration-[#D9531E] decoration-2 underline-offset-4"
                        : "text-slate-200 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-4 w-4 opacity-75" aria-hidden="true" />
                  </Link>

                  <AnimatePresence>
                    {openDropdown === menuKey && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className={`absolute left-0 top-full pt-2 ${
                          menuKey === "services" ? "w-[440px]" : "w-[280px]"
                        }`}
                      >
                        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-900/20">
                          {menuKey === "services" ? (
                            <div className="grid grid-cols-2 gap-1">
                              {SERVICES.map((svc) => (
                                <Link
                                  key={svc.slug}
                                  href={`/services/${svc.slug}`}
                                  onClick={() => setOpenDropdown(null)}
                                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[#FFF4EE] hover:text-[#B84214] transition-colors"
                                >
                                  {svc.name}
                                </Link>
                              ))}
                              <Link
                                href="/services"
                                onClick={() => setOpenDropdown(null)}
                                className="col-span-2 mt-1 border-t border-slate-100 pt-2 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0369A1] hover:text-[#D9531E]"
                              >
                                View All 9 Plumbing Silos →
                              </Link>
                            </div>
                          ) : (
                            <div className="flex flex-col gap-1">
                              <Link
                                href="/locations"
                                onClick={() => setOpenDropdown(null)}
                                className="rounded-xl px-3 py-2 text-sm font-bold text-[#0B1F33] hover:bg-[#FFF4EE] hover:text-[#B84214]"
                              >
                                South Fulton, GA (Hub)
                              </Link>
                              {LOCATIONS.map((loc) => (
                                <Link
                                  key={loc.slug}
                                  href={`/locations/${loc.slug}`}
                                  onClick={() => setOpenDropdown(null)}
                                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[#FFF4EE] hover:text-[#B84214] transition-colors"
                                >
                                  {loc.fullName}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-white/12 text-white underline decoration-[#D9531E] decoration-2 underline-offset-4"
                    : "text-slate-200 hover:bg-white/8 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <CallNowButton label="Call Now" size="sm" pulse />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white hover:bg-white/15 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-[#071524] lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-base font-semibold ${
                    isActive(item.href)
                      ? "bg-white/12 text-white border-l-4 border-[#D9531E]"
                      : "text-slate-200 hover:bg-white/8"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-3 border-t border-white/10">
                <p className="px-4 pb-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                  Nearby Markets
                </p>
                <div className="grid grid-cols-2 gap-1.5 px-2">
                  {LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/12"
                    >
                      {loc.fullName}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-3">
                <CallNowButton label="Call Now — 24/7 Dispatch" size="md" className="w-full" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
