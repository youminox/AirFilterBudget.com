export const AMAZON_TAG_US = "airfilterbudget-20";
export const AMAZON_TAG_ES = "airfilterbudget-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: "purifier" | "filter" | "combo";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  estimatedPrice?: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & International (US): amazon.com with tag=airfilterbudget-20
 * - Spain & Europe (ES): amazon.es with tag=airfilterbudget-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const AIR_FILTER_CATALOG: Record<string, AmazonProductRecommendation> = {
  COWAY_AP1512HH: {
    id: "coway-ap-1512hh",
    badge: "Best 5-Year Value",
    title: "Coway Airmega AP-1512HH Mighty True HEPA Purifier",
    subtitle: "361 sq ft coverage, Eco Mode idle power draw, and low annual filter replacement cost.",
    features: [
      "Washable pre-filter extends main True HEPA life up to 12 months",
      "Eco Mode cuts idle draw to under 5W when indoor air is clean",
      "5-year filter + electricity cost beats most budget cylindrical units",
    ],
    categoryType: "purifier",
    queryUS: "Coway Airmega AP-1512HH True HEPA Air Purifier",
    queryES: "Coway Airmega AP-1512HH Purificador Aire",
    ctaLabel: "Check Price on Amazon",
    estimatedPrice: "$189–$229",
  },
  LEVOIT_CORE_300: {
    id: "levoit-core-300",
    badge: "Best Compact Bedroom Unit",
    title: "Levoit Core 300-P Air Purifier & Core 300-RF Filters",
    subtitle: "219 sq ft room rating with widely available OEM and multipack replacement filters.",
    features: [
      "Compact 45W motor suitable for bedrooms, nurseries, and home offices",
      "Quiet 24 dB Sleep Mode for uninterrupted overnight operation",
      "Multiple specialized filter options (Toxin Absorber, Pet Allergy, Smoke)",
    ],
    categoryType: "purifier",
    queryUS: "Levoit Core 300 Air Purifier",
    queryES: "Levoit Core 300 Purificador de Aire",
    ctaLabel: "Check Price on Amazon",
    estimatedPrice: "$89–$99",
  },
  WINIX_5500_2: {
    id: "winix-5500-2",
    badge: "Washable Carbon Champion",
    title: "Winix 5500-2 Air Purifier with Washable AOC Carbon",
    subtitle: "360 sq ft room capacity with a washable pellet carbon filter that lowers 5-year upkeep.",
    features: [
      "Washable Advanced Odor Control (AOC) carbon filter reduces replacement waste",
      "True HEPA captures 99.97% of 0.3-micron allergens and wildfire particles",
      "Smart Auto Mode adjusts fan speed automatically to preserve filter life",
    ],
    categoryType: "purifier",
    queryUS: "Winix 5500-2 Air Purifier True HEPA",
    queryES: "Winix 5500-2 Purificador de Aire",
    ctaLabel: "Check Price on Amazon",
    estimatedPrice: "$159–$189",
  },
  BLUEAIR_211I_MAX: {
    id: "blueair-211i-max",
    badge: "Best Large Room CADR",
    title: "Blueair Blue Pure 211i Max Air Purifier",
    subtitle: "635 sq ft (4.8 ACH) high-airflow purifier with washable fabric pre-filter sleeve.",
    features: [
      "HEPASilent dual-filtration delivers high CADR at lower wattage and noise",
      "Machine-washable fabric pre-filter traps pet hair before it clogs the main filter",
      "Energy Star certified for 24/7 living room and open-floor-plan operation",
    ],
    categoryType: "purifier",
    queryUS: "Blueair Blue Pure 211i Max Air Purifier",
    queryES: "Blueair Blue Pure 211i Max Purificador",
    ctaLabel: "Check Price on Amazon",
    estimatedPrice: "$299–$349",
  },
  FILTER_MULTIPACK_GENERIC: {
    id: "hepa-filter-multipack",
    badge: "Filter Budget Saver",
    title: "True HEPA + Activated Carbon Replacement Filter Multipacks",
    subtitle: "Buying 2-pack or 4-pack replacement cartridges cuts 3-year filter costs by 25–40%.",
    features: [
      "Exact model-code matched HEPA + activated carbon replacement kits",
      "Includes bonus pre-filter wraps on many multi-pack bundles",
      "Lower per-change cost compared to single-box emergency replacements",
    ],
    categoryType: "filter",
    queryUS: "True HEPA replacement air purifier filter multipack",
    queryES: "Filtro recambio HEPA purificador aire pack",
    ctaLabel: "Compare Filter Packs on Amazon",
    estimatedPrice: "$28–$65",
  },
  MEDIFY_MA40: {
    id: "medify-ma-40",
    badge: "H13 Heavy Duty",
    title: "Medify MA-40 Medical-Grade H13 Air Purifier",
    subtitle: "420 sq ft to 840 sq ft coverage with high-efficiency H13 HEPA + carbon stage.",
    features: [
      "Dual-sided air intake or tower footprint for fast room air turnover",
      "H13 HEPA media rated for fine smoke, dust, and pollen capture",
      "Predictable 2,500–3,000 hour filter replacement intervals",
    ],
    categoryType: "purifier",
    queryUS: "Medify MA-40 Air Purifier H13 HEPA",
    queryES: "Medify MA-40 Purificador Aire H13",
    ctaLabel: "Check Price on Amazon",
    estimatedPrice: "$199–$249",
  },
};

export const CLUSTER_PRODUCT_DEFAULTS: Record<string, AmazonProductRecommendation> = {
  "model-vs-model-comparisons": AIR_FILTER_CATALOG.COWAY_AP1512HH,
  "replacement-filter-guides": AIR_FILTER_CATALOG.FILTER_MULTIPACK_GENERIC,
  "model-reviews-tco": AIR_FILTER_CATALOG.WINIX_5500_2,
  "room-size-buyers-guides": AIR_FILTER_CATALOG.BLUEAIR_211I_MAX,
  "pollutant-use-case-guides": AIR_FILTER_CATALOG.MEDIFY_MA40,
  "budget-low-cost-guides": AIR_FILTER_CATALOG.LEVOIT_CORE_300,
  "filter-compatibility-care": AIR_FILTER_CATALOG.FILTER_MULTIPACK_GENERIC,
  "cost-and-energy-math": AIR_FILTER_CATALOG.COWAY_AP1512HH,
  "room-sizing-airflow": AIR_FILTER_CATALOG.BLUEAIR_211I_MAX,
  "filtration-tech-troubleshooting": AIR_FILTER_CATALOG.WINIX_5500_2,
  "air-quality-playbooks": AIR_FILTER_CATALOG.LEVOIT_CORE_300,
};
