export const SITE_NAME = "AirFilterBudget";
export const SITE_DOMAIN = "AirFilterBudget.com";
export const SITE_URL = "https://airfilterbudget.com";
export const SITE_TAGLINE = "1, 3 & 5-Year Air Purifier Cost Calculator & Filter Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  type: "transactional" | "informational";
  description: string;
  targetCount: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "model-vs-model-comparisons",
    name: "Model vs Model 5-Year Cost Comparisons",
    shortName: "Model Comparisons",
    type: "transactional",
    description:
      "Side-by-side 1, 3, and 5-year total cost of ownership comparisons pitting popular air purifiers against each other on hardware, replacement filters, and electricity.",
    targetCount: 300,
  },
  {
    id: "replacement-filter-guides",
    name: "Exact Replacement Filter Guides by Model",
    shortName: "Replacement Filters",
    type: "transactional",
    description:
      "Model-by-model replacement HEPA and activated carbon filter guides comparing OEM cartridges against verified compatible multipacks and annual filter costs.",
    targetCount: 300,
  },
  {
    id: "model-reviews-tco",
    name: "Air Purifier Reviews & 5-Year TCO Audits",
    shortName: "Model TCO Reviews",
    type: "transactional",
    description:
      "In-depth 5-year ownership cost audits for leading purifiers from Levoit, Coway, Winix, Blueair, Shark, Dyson, Medify, Honeywell, and Austin Air.",
    targetCount: 240,
  },
  {
    id: "room-size-buyers-guides",
    name: "Room Size & Space Buyer's Guides",
    shortName: "By Room Size",
    type: "transactional",
    description:
      "CADR-matched air purifier recommendations for small bedrooms, nurseries, master suites, open-concept living rooms, basements, studios, and home offices.",
    targetCount: 220,
  },
  {
    id: "pollutant-use-case-guides",
    name: "Pollutant & Use-Case Purifier Guides",
    shortName: "By Pollutant",
    type: "transactional",
    description:
      "Targeted purifier and carbon-weight buyer's guides for wildfire smoke, pet dander, litter box odors, VOCs, mold spores, pollen allergies, and cooking smoke.",
    targetCount: 220,
  },
  {
    id: "budget-low-cost-guides",
    name: "Budget & Low-Operating-Cost Purifiers",
    shortName: "Low Running Cost",
    type: "transactional",
    description:
      "Best purifiers under $100 to $500 ranked by lowest annual replacement filter cost, washable pre-filters, and 24/7 Energy Star electricity efficiency.",
    targetCount: 220,
  },
  {
    id: "filter-compatibility-care",
    name: "Filter Compatibility & Maintenance Guides",
    shortName: "Filter Care",
    type: "informational",
    description:
      "How to verify exact replacement filter codes, evaluate OEM vs aftermarket filters safely, clean washable pre-filters, and spot HEPA saturation.",
    targetCount: 25,
  },
  {
    id: "cost-and-energy-math",
    name: "Purifier Cost & Electricity Math",
    shortName: "Cost & kWh Math",
    type: "informational",
    description:
      "Step-by-step formulas to calculate 1, 3, and 5-year purifier ownership costs, 24/7 kWh electricity bills, filter subscription math, and break-even timelines.",
    targetCount: 20,
  },
  {
    id: "room-sizing-airflow",
    name: "Room Sizing, CADR & Airflow Science",
    shortName: "Room Sizing",
    type: "informational",
    description:
      "How to convert square footage and ceiling height into required CADR and ACH, optimize purifier placement, and compare one large unit vs two small units.",
    targetCount: 20,
  },
  {
    id: "filtration-tech-troubleshooting",
    name: "Filtration Tech & Troubleshooting",
    shortName: "Tech & Fixes",
    type: "informational",
    description:
      "Clear technical explainers on True HEPA vs H13, activated carbon pellet weight, ionizer/ozone safety, decibel noise scales, and sensor troubleshooting.",
    targetCount: 20,
  },
  {
    id: "air-quality-playbooks",
    name: "Seasonal Air Quality Playbooks",
    shortName: "Air Playbooks",
    type: "informational",
    description:
      "Practical indoor air playbooks for wildfire smoke season, spring pollen spikes, multi-pet homes, winter humidifier pairing, and nursery air safety.",
    targetCount: 15,
  },
];

export const TRANSACTIONAL_CLUSTERS = CLUSTERS.filter((c) => c.type === "transactional");
export const INFORMATIONAL_CLUSTERS = CLUSTERS.filter((c) => c.type === "informational");

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
