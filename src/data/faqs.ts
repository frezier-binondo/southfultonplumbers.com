export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const MAIN_FAQS: FAQItem[] = [
  {
    id: "phone-only-dispatch",
    category: "Calling & Dispatch",
    question: "Why does South Fulton Plumbers use phone-only dispatch instead of online lead forms?",
    answer:
      "Plumbing issues—especially active leaks, backed-up drains, and failed water heaters—rarely fit neatly into a web contact form that sits in an inbox for hours. Calling directly lets our dispatcher triage urgency immediately, walk you through safe shutoff steps if water is spreading, and route a properly stocked service truck to your South Fulton neighborhood without delay.",
  },
  {
    id: "what-to-have-ready",
    category: "Calling & Dispatch",
    question: "What information should I have ready before I tap Call Now?",
    answer:
      "Have your street address and nearest major intersection ready, note whether water is actively leaking or shut off, know whether your home sits on a slab, crawlspace, or basement, and note any key equipment details (such as gas vs. electric water heater, affected fixtures, or whether you poured chemical drain openers recently).",
  },
  {
    id: "emergency-definition",
    category: "Emergencies",
    question: "What counts as a true plumbing emergency versus a scheduled repair?",
    answer:
      "Treat burst supply pipes, water spraying behind walls or ceilings, seized main shutoff valves during a leak, raw sewage backing up into tubs or floor drains, active water heater tank ruptures, and sudden whole-home water loss as urgent emergencies—Call Now immediately. Single slow sinks, dripping faucets, or minor running toilets can typically be scheduled for prompt daytime service.",
  },
  {
    id: "service-areas",
    category: "Service Area",
    question: "Which cities and neighborhoods do you serve around South Fulton, GA?",
    answer:
      "We serve all districts across the City of South Fulton—including Sandtown, Cascade, Cliftondale, Old National, Cedar Grove, Red Oak, Welcome All, and Stonewall Tell—along with five nearby markets: Fairburn, Union City, College Park, East Point, and Palmetto, GA.",
  },
  {
    id: "shutoff-valve-location",
    category: "Emergencies",
    question: "Where is the main water shutoff valve usually located in South Fulton homes?",
    answer:
      "In newer slab-on-grade homes across Cliftondale, Fairburn, and Union City, look along the front garage wall, inside the utility closet beside your water heater, or inside a covered exterior wall box facing the street. In older crawlspace homes near Cascade, College Park, and East Point, check just inside the crawlspace entrance or at the curbside meter box near the road.",
  },
  {
    id: "slab-leak-jackhammer",
    category: "Leaks & Pipes",
    question: "If I have a slab leak in South Fulton, will you have to jackhammer my flooring?",
    answer:
      "Not necessarily. After pinpointing the leaking line with non-invasive acoustic and thermal diagnostics, we compare direct slab spot access against an overhead PEX reroute. In many South Fulton slab homes, rerouting the failed line neatly through walls and attic space solves the leak permanently without touching kitchen tile or hardwood.",
  },
  {
    id: "drain-cleaning-vs-hydro-jetting",
    category: "Drains & Sewers",
    question: "When is hydro jetting better than standard drain snaking?",
    answer:
      "Standard mechanical cabling works great for isolated bathroom hair clogs or routine localized stoppages. Hydro jetting is far better when kitchen lines or main sewer laterals clog repeatedly due to hardened grease coatings, cast-iron rust scale, or dense fine tree roots—scouring the entire 360-degree inner pipe wall clean after verifying pipe soundness.",
  },
  {
    id: "water-heater-repair-vs-replace",
    category: "Water Heaters",
    question: "Should I repair my water heater or install a new one?",
    answer:
      "If your heater is under eight years old and has a sound steel tank with a failed element, thermostat, igniter, or relief valve, targeted repair is usually economical and dependable. If water is weeping directly from the rusted tank shell—or if a 10-to-12-year-old unit needs major gas-valve work—upgrading to a new code-compliant tank or tankless unit is the safer long-term value.",
  },
  {
    id: "sewer-responsibility-811",
    category: "Drains & Sewers",
    question: "Who is responsible for underground sewer and yard water lines—me or the county?",
    answer:
      "In South Fulton and neighboring Fulton County municipalities, homeowners generally own and maintain the private water service line from the street meter box into the house, as well as the private sewer lateral from the foundation out to the municipal sewer main connection. Whenever outdoor excavation is needed, Georgia 811 underground utility locating is completed before any digging begins.",
  },
  {
    id: "pricing-factors",
    category: "Service & Process",
    question: "How is plumbing repair scope explained before work begins?",
    answer:
      "Because every home's pipe access, valve condition, and code requirements differ, accurate pricing requires inspecting the actual failure first rather than guessing blind numbers over the phone. On site, your licensed plumber diagnoses the root cause, walks you through practical repair or replacement choices clearly, and confirms scope before performing permanent work.",
  },
];
