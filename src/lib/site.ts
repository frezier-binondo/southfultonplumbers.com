export const SITE = {
  brand: "South Fulton Plumbers",
  domain: "https://southfultonplumbers.com",
  phoneHref: "tel:+17262689261",
  ctaLabel: "Call Now",
  city: "South Fulton",
  state: "GA",
  region: "South Fulton, GA",
  mapShortUrl: "https://maps.app.goo.gl/Sk29uD6Rvf9TQSyv8",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=South+Fulton,+GA&t=&z=12&ie=UTF8&iwloc=&output=embed",
  hours: "24/7 Emergency Phone Dispatch • Scheduled Appointments Mon–Sat",
  nearbyMarkets: [
    "Fairburn, GA",
    "Union City, GA",
    "College Park, GA",
    "East Point, GA",
    "Palmetto, GA",
  ],
} as const;

export const EXTERNAL_AUTHORITIES = {
  georgia811: {
    label: "Georgia 811 Utility Protection Center",
    href: "https://www.georgia811.com/",
    desc: "Official underground utility locating and excavation safety guidance for Georgia.",
  },
  epaWaterSense: {
    label: "EPA WaterSense Program",
    href: "https://www.epa.gov/watersense",
    desc: "U.S. Environmental Protection Agency guidance on water-efficient plumbing fixtures and leak reduction.",
  },
  energyStarWaterHeaters: {
    label: "ENERGY STAR Water Heaters Guide",
    href: "https://www.energystar.gov/products/water_heaters",
    desc: "Federal efficiency standards and selection guidance for tank and tankless water heaters.",
  },
  fultonWater: {
    label: "Fulton County Water Resources",
    href: "https://www.fultoncountyga.gov/services/water-services",
    desc: "Public water and sewer infrastructure updates for Fulton County residents.",
  },
  cityOfSouthFulton: {
    label: "City of South Fulton Official Portal",
    href: "https://www.cityofsouthfultonga.gov/",
    desc: "Local municipal permits, building codes, and neighborhood services in South Fulton, GA.",
  },
  doeWaterHeating: {
    label: "U.S. Department of Energy Water Heating Guide",
    href: "https://www.energy.gov/energysaver/water-heating",
    desc: "Technical energy-saving advice on water heater sizing, maintenance, and operating efficiency.",
  },
} as const;
