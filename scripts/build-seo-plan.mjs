#!/usr/bin/env node
/**
 * Builds data/seo-plan.json with 1,600 unique, zero-cannibalization URLs:
 * - 1,500 transactional (requiresImage: true, minWords: 1100)
 * - 100 informational (requiresImage: false, minWords: 850)
 * Format: compact 1-line-per-object JSON array.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// 26 core models for 1v1 comparisons (26*25/2 = 325 -> take 300)
const COMPARE_MODELS = [
  "Levoit Core 300",
  "Levoit Core 300S",
  "Levoit Core 400S",
  "Levoit Core 600S",
  "Levoit Vital 100S",
  "Levoit Vital 200S",
  "Coway Airmega AP-1512HH",
  "Coway Airmega 250",
  "Coway Airmega 400",
  "Coway Airmega 150",
  "Winix 5500-2",
  "Winix C545",
  "Winix AM90",
  "Winix 9800",
  "Blueair Blue Pure 211i Max",
  "Blueair Blue Pure 311i Max",
  "Blueair Blue Pure 411i Max",
  "Shark NeverChange MAX",
  "Shark NeverChange Compact",
  "Dyson Purifier Cool TP07",
  "Dyson Purifier Big Quiet",
  "Medify MA-40",
  "Medify MA-50",
  "Medify MA-25",
  "Honeywell HPA300",
  "Austin Air HealthMate",
];

// 100 distinct models for replacement filter guides (100 * 3 = 300)
const FILTER_MODELS_100 = [
  "Levoit Core 300", "Levoit Core 300S", "Levoit Core 400S", "Levoit Core 600S", "Levoit Core 200S",
  "Levoit Core Mini", "Levoit Vital 100", "Levoit Vital 100S", "Levoit Vital 200S", "Levoit LV-H132",
  "Levoit LV-H133", "Levoit LV-PUR131", "Levoit Vista 200", "Levoit EverestAir", "Coway Airmega AP-1512HH",
  "Coway Airmega 150", "Coway Airmega 160", "Coway Airmega 200M", "Coway Airmega 230", "Coway Airmega 240",
  "Coway Airmega 250", "Coway Airmega 300", "Coway Airmega 400", "Coway Airmega ProX", "Winix 5500-2",
  "Winix 5300-2", "Winix 6300-2", "Winix C545", "Winix C535", "Winix AM90",
  "Winix AM80", "Winix 9800", "Winix A230", "Winix A231", "Winix HR900",
  "Blueair Blue Pure 211i Max", "Blueair Blue Pure 311i Max", "Blueair Blue Pure 411i Max", "Blueair Blue Pure 511", "Blueair Classic 405",
  "Blueair Classic 605", "Blueair DustMagnet 5440i", "Blueair HealthProtect 7470i", "Shark NeverChange HP302", "Shark NeverChange HP152",
  "Shark Air Purifier 6 HE601", "Shark Air Purifier 4 HE401", "Dyson Purifier Cool TP07", "Dyson Purifier Hot Cool HP07", "Dyson Purifier Cool TP04",
  "Dyson Pure Cool TP01", "Dyson Purifier Humidify PH03", "Dyson Purifier Big Quiet BP03", "Medify MA-14", "Medify MA-15",
  "Medify MA-25", "Medify MA-40", "Medify MA-50", "Medify MA-112", "Honeywell HPA100",
  "Honeywell HPA200", "Honeywell HPA300", "Honeywell HPA5100", "Honeywell HPA5300", "Honeywell InSight HPA5200",
  "GermGuardian AC4825", "GermGuardian AC5000", "GermGuardian AC4100", "GermGuardian AC9200", "Rabbit Air MinusA2",
  "Rabbit Air A3", "Rabbit Air BioGS 2.0", "Alen BreatheSmart 75i", "Alen BreatheSmart 45i", "Alen BreatheSmart Classic",
  "Alen Flex", "Mila Air Purifier", "IQAir HealthPro Plus", "Austin Air HealthMate", "Austin Air HealthMate Plus",
  "Austin Air Bedroom Machine", "Oransi Mod", "Oransi Mod Jr", "Oransi EJ120", "PuroAir 240",
  "PuroAir 400", "Clorox Large Room 11010", "Clorox Medium Room 11020", "Bissell air320", "Bissell air220",
  "Bissell MyAir", "Hathaspace HSP001", "Hathaspace HSP002", "Okaysou AirMax8L", "Renpho RP-AP001",
  "Vornado AC350", "Vornado AC550", "Molekule Air Pro", "Molekule Air Mini Plus", "Xiaomi Smart Air Purifier 4",
];

// 20 additional models for 120 * 2 = 240 model TCO reviews
const REVIEW_MODELS_120 = [
  ...FILTER_MODELS_100,
  "Coway Airmega 400S", "Winix C909", "Winix T810", "Blueair Blue Pure 211 Plus", "Blueair Blue Pure 311 Auto",
  "Blueair Blue Pure 411a Max", "Medify MA-35", "Medify MA-125", "Honeywell AirGenius 5", "Honeywell HPA060",
  "Dyson Purifier Cool Formaldehyde TP09", "Shark Air Purifier MAX HP202", "Levoit Core 100S", "Levoit Core P350", "GermGuardian AC4300",
  "Rabbit Air MinusA2 SPA-780A", "Alen BreatheSmart FIT50", "PuroAir 130i", "Oransi AirMend", "IQAir Atem X",
];

const ROOM_TYPES = [
  "Small Bedroom", "Master Bedroom", "Baby Nursery", "Studio Apartment", "Open Living Room",
  "Finished Basement", "Home Office", "College Dorm Room", "Garage Workshop", "Pet Room",
  "Sunroom", "Kitchen Area", "Attic Loft", "RV Cabin", "Small Classroom",
  "Waiting Room", "Yoga Studio", "Walk-In Closet", "Dining Room", "Kids Playroom",
  "Guest Bedroom", "Apartment Hallway",
];

const ROOM_ANGLES = [
  { key: "under $150", desc: "budget upfront pricing under $150 with low filter upkeep" },
  { key: "quiet 24 dB", desc: "ultra-quiet overnight acoustics under 24 dB" },
  { key: "Energy Star 24/7", desc: "lowest 24/7 Energy Star electricity cost" },
  { key: "high CADR 4.8 ACH", desc: "rapid 4.8 air changes per hour circulation" },
  { key: "low filter cost", desc: "lowest 5-year replacement HEPA filter expense" },
  { key: "washable pre-filter", desc: "washable pre-filter longevity for lower waste" },
  { key: "smart auto mode", desc: "PM2.5 auto-sensor speed throttling to save power" },
  { key: "compact footprint", desc: "space-saving compact chassis and low operating cost" },
  { key: "tall tower", desc: "vertical tower airflow with predictable filter packs" },
  { key: "dual-intake", desc: "dual-sided HEPA intake for faster room turnover" },
];

const POLLUTANTS = [
  "Wildfire Smoke", "Cat Litter Odor", "Dog Dander", "Cooking Grease Smoke", "Cigarette Smoke",
  "VOCs and Paint Fumes", "Basement Mold Spores", "Spring Tree Pollen", "Dust Mites", "Bird Feather Dust",
  "Formaldehyde Off-Gassing", "Urban Traffic PM2.5", "Fireplace Ash Soot", "Litter Box Ammonia", "Newborn Nursery Dust",
  "Allergy and Asthma Triggers", "Seasonal Ragweed Pollen", "Craft Resin Fumes", "3D Printer VOCs", "Musty Closet Odors",
  "Pet Urine Odors", "Drywall Renovation Dust",
];

const POLLUTANT_ANGLES = [
  { key: "small room", desc: "compact rooms under 250 sq ft" },
  { key: "large room", desc: "open spaces over 500 sq ft" },
  { key: "heavy carbon", desc: "deep pelletized activated carbon beds" },
  { key: "H13 HEPA", desc: "high-efficiency H13 medical-grade filtration" },
  { key: "washable pre-filter", desc: "washable outer pre-filters for heavy hair and lint" },
  { key: "quiet bedroom", desc: "whisper-quiet overnight sleep operation" },
  { key: "under $150", desc: "affordable upfront models under $150" },
  { key: "Energy Star", desc: "low-wattage 24/7 continuous operation" },
  { key: "5-year low TCO", desc: "lowest 5-year filter and electricity total cost" },
  { key: "multipack filter savings", desc: "models with inexpensive multipack replacement filters" },
];

const BUDGET_ANGLES = [
  "Under $80", "Under $100", "Under $120", "Under $150", "Under $200",
  "Under $250", "Under $300", "Under $400", "Under $500", "Filters Under $25",
  "Filters Under $40", "Annual Filter Cost Under $50", "Under 25 Watts 24/7", "Washable Pre-Filter",
  "No-Subscription Filters", "Longest Lasting HEPA", "Lowest 5-Year TCO", "Eco Mode Auto-Dimming",
  "Multi-Room 2-Pack", "Student Apartment Budget", "Zero-Ozone Certified", "Low-Maintenance Senior",
];

const BUDGET_PROFILES = [
  "Bedroom", "Living Room", "Pet Owners", "Allergy Relief", "Wildfire Smoke",
  "Small Apartment", "Home Office", "Nursery", "Basement", "Open Floor Plan",
];

const INFO_TOPICS = {
  "filter-compatibility-care": [
    ["how to find exact replacement air purifier filter code", "How to Find the Exact Replacement Filter Code for Any Air Purifier"],
    ["oem vs aftermarket hepa air purifier filters", "OEM vs Aftermarket Replacement HEPA Filters: Fit, Airflow & Cost Math"],
    ["how often to vacuum washable pre filter", "How Often Should You Vacuum or Wash a Purifier Pre-Filter?"],
    ["signs your hepa filter is clogged and wasting electricity", "5 Signs Your HEPA Filter Is Saturated and Wasting Electricity"],
    ["how to tell when activated carbon filter is full", "How to Tell When an Activated Carbon Filter Is Saturated (Even If It Looks Clean)"],
    ["can you vacuum a true hepa filter safely", "Can You Vacuum a True HEPA Filter Without Ruining the Fibers?"],
    ["storing spare air purifier filters without losing carbon", "How to Store Spare Carbon and HEPA Filters Without Degrading Media"],
    ["resetting air purifier filter indicator light safely", "When to Reset vs Actually Replace Your Purifier Filter Indicator"],
    ["levoit core 300 filter color guide", "Levoit Core 300 Filter Color Guide: Original vs Toxin vs Pet Allergy"],
    ["coway ap-1512hh green hepa vs standard filter", "Coway AP-1512HH Green HEPA vs Standard Filter: Compatibility & Lifespan"],
    ["winix filter a vs filter h vs filter s compatibility", "Winix Filter A vs Filter H vs Filter S: How to Match Your Model Number"],
    ["blueair particle vs smokestop filter differences", "Blueair Particle vs SmokeStop Filters: Carbon Weight & Lifespan"],
    ["why cheap generic filters reduce purifier cadr", "Why Poorly Sealed Generic Filters Drop Real-World CADR by 30%"],
    ["how pet hair shortens main hepa filter life", "How Pet Hair Shortens HEPA Filter Life and How Pre-Filters Save $60/Year"],
    ["wildfire smoke impact on filter replacement schedule", "How Wildfire Smoke Cuts HEPA Filter Lifespan from 12 Months to 6 Weeks"],
    ["cleaning air purifier intake grilles and fan blades", "Step-by-Step Guide to Cleaning Air Purifier Intake Grilles and Sensors"],
    ["does running purifier on high wear out filters faster", "Does Running an Air Purifier on High Speed Wear Out Filters Faster?"],
    ["identifying genuine vs counterfeit replacement filters", "How to Spot Counterfeit Replacement HEPA Filters Before Installing"],
    ["carbon pellet weight vs carbon coated sponge", "Pelletized Activated Carbon vs Carbon-Coated Foam: Lifespan Explained"],
    ["shark neverchange hepa vs traditional replaceable filters", "Shark NeverChange DebrisDefense vs Traditional Replaceable Filters Explained"],
    ["medify h13 filter replacement schedule by fan speed", "How Fan Speed Changes Medify H13 Filter Replacement Hours"],
    ["honeywell filter r vs filter a sizing chart", "Honeywell Filter R vs Filter A: Counting Filters Per Model"],
    ["dyson combi glass hepa vs separated carbon filters", "Dyson Combi Glass HEPA vs Older Two-Piece Filter Cartridges"],
    ["moisture damage to hepa and carbon media", "How High Bathroom or Basement Humidity Ruins HEPA and Carbon Filters"],
    ["recycling or disposing used air purifier filters", "How to Dispose of Used HEPA and Carbon Filters Safely"],
  ],
  "cost-and-energy-math": [
    ["how to calculate 5 year air purifier cost", "How to Calculate the True 1, 3, and 5-Year Ownership Cost of an Air Purifier"],
    ["air purifier electricity cost 24 7 per month", "How Much Electricity Does Running an Air Purifier 24/7 Really Cost?"],
    ["when a cheap air purifier costs more than a premium one", "The Cheap Purifier Trap: When Low Upfront Price Costs More by Year 2"],
    ["air purifier break even point math explained", "Air Purifier Break-Even Math: Comparing High-Efficiency vs Budget Motors"],
    ["ac motor vs brushless dc motor purifier wattage", "AC Motor vs Brushless DC (EC) Motor: 5-Year Electricity Savings"],
    ["eco mode vs continuous low speed power draw", "Eco Mode Idle Draw vs Continuous Low Speed: Annual kWh Comparison"],
    ["filter multipack vs single filter cost per month", "Buying Filter Multipacks vs Single Cartridges: 5-Year Savings Math"],
    ["california vs texas air purifier electricity cost", "How Local Electricity Rates ($0.12 vs $0.35/kWh) Change Purifier Rankings"],
    ["energy star air purifier certification requirements", "What Energy Star Certification Actually Guarantees on Purifier Wattage"],
    ["calculating cost per 100 cadr delivered", "Cost Per 100 CFM of CADR: The Fair Way to Compare Purifier Value"],
    ["two small purifiers vs one large purifier operating cost", "One Large Purifier vs Two Small Purifiers: 5-Year Filter & Power Math"],
    ["auto mode vs manual medium speed filter cost", "Auto Mode vs Constant Medium Speed: Which Saves More on Filters?"],
    ["annual air purifier maintenance budget worksheet", "Annual Air Purifier Maintenance Budget: Realistic Per-Room Estimates"],
    ["subscription filter discounts vs open market pricing", "Are Manufacturer Filter Subscriptions Worth It Over 5 Years?"],
    ["dyson vs traditional hepa 5 year ownership economics", "Designer Bladeless Purifiers vs Box HEPA Units: 5-Year Cost Breakdown"],
    ["washable carbon filter savings over 5 years", "How Much Does a Washable Carbon Stage Actually Save Over 5 Years?"],
    ["power draw of uv c and ionizer features", "Do UV-C Lamps and Ionizers Add Meaningful Electricity or Bulb Costs?"],
    ["off peak vs continuous purifier scheduling math", "Should You Turn Off Your Air Purifier When You Leave Home? Cost Math"],
    ["watt meter testing for air purifiers at home", "How to Measure Your Air Purifier's Real Wattage with a Kill A Watt Meter"],
    ["commercial vs residential purifier cost per square foot", "Cost Per Square Foot of Clean Air: Small vs Extra-Large Purifiers"],
  ],
  "room-sizing-airflow": [
    ["how to calculate cadr needed for your room", "How to Calculate the Exact Smoke, Dust, and Pollen CADR Your Room Needs"],
    ["ach air changes per hour explained simply", "Air Changes Per Hour (ACH): Why 4.8 ACH Matters for Allergies & Smoke"],
    ["aham 2/3 rule for air purifier sizing", "The AHAM 2/3 Rule Explained: Matching Room Square Footage to CADR"],
    ["high ceiling rooms air purifier volume adjustment", "How 10-Foot and 12-Foot Ceilings Change Your Purifier Sizing Math"],
    ["best place to put an air purifier in a bedroom", "Where to Place an Air Purifier in a Bedroom for Maximum Airflow"],
    ["open concept living room air purifier placement", "Air Purifier Placement in Open-Concept Living Rooms & Kitchens"],
    ["does an air purifier work with doors open", "Do Air Purifiers Work With Bedroom Doors Open or Windows Cracked?"],
    ["distance from walls and curtains for purifier intake", "Minimum Wall Clearance for Rear, Side, and 360-Degree Purifier Intakes"],
    ["why manufacturer square footage claims are misleading", "Why 'Up to 1,500 Sq Ft' Marketing Claims Are Often Only 1 ACH"],
    ["noise level vs cadr trade off at sleep speed", "The Noise-to-CADR Trade-Off: Why High-CADR Units Run Quieter on Low"],
    ["can one purifier clean two adjacent rooms", "Can One Air Purifier Clean Two Adjacent Rooms Through a Hallway?"],
    ["basement air circulation and purifier placement", "Basement Air Circulation: Pairing a Dehumidifier and HEPA Purifier"],
    ["ceiling fan direction with an air purifier", "Should You Run a Ceiling Fan Together With Your Air Purifier?"],
    ["hvac central fan vs standalone hepa purifier", "Central HVAC MERV-13 Filter vs Standalone HEPA Purifier: Airflow Math"],
    ["corner placement vs center wall placement airflow", "Corner Placement vs Center-Wall Placement: Avoiding Dead Air Zones"],
    ["nursery air purifier placement away from crib", "Safe Nursery Air Purifier Placement: Airflow, Cord Safety & Decibels"],
    ["home office desk vs floor placement for purifiers", "Desktop vs Floor Placement for Small Home Office Air Purifiers"],
    ["kitchen grease and smoke distance guidelines", "How Far From the Stove Should You Place a Kitchen Air Purifier?"],
    ["estimating room volume in cubic feet fast", "Quick Formula to Convert Room Dimensions Into Cubic Feet for 5 ACH"],
    ["garage workshop dust collection vs room air purifier", "Woodshop Air Scrubber vs Household HEPA Purifier: CFM Differences"],
  ],
  "filtration-tech-troubleshooting": [
    ["true hepa h11 vs h13 vs hepa type difference", "True HEPA (H11/H12) vs H13 vs 'HEPA-Type': Efficiency & Airflow Trade-Offs"],
    ["does higher hepa grade mean slower airflow", "Why H13 Media Creates More Static Pressure Than H11—And When It Matters"],
    ["what is carb zero ozone certification", "What CARB Zero-Ozone Certification Means When Buying an Air Purifier"],
    ["bipolar ionization and plasmawave safety explained", "Ionizers, PlasmaWave & Bipolar Ionization: How to Toggle Them Safely"],
    ["why my air purifier smells sour or musty", "Why Your Air Purifier Smells Sour or Musty (and How to Fix It Fast)"],
    ["air purifier pm2.5 sensor stuck on red or blue", "Why Your Purifier's PM2.5 Sensor Is Stuck on Red or Blue—and How to Clean It"],
    ["decibel scale for air purifiers sleeping comfort", "Understanding Air Purifier Decibels (20 dB vs 50 dB) for Light Sleepers"],
    ["activated carbon vs potassium permanganate for vocs", "Activated Carbon vs Potassium Permanganate Blends for Smoke & VOCs"],
    ["hepa silent electrostatic filtration pros and cons", "How Electrostatic-Assisted Filtration (HEPASilent) Works and Ozone Rules"],
    ["why air purifier emits plastic smell when new", "Why a Brand-New Air Purifier Smells Like Plastic and How Long It Lasts"],
    ["smart app wifi air quality sensors accuracy", "How Accurate Are Built-In Infrared PM2.5 Sensors vs Laser Counters?"],
    ["air purifier rattling or humming noise fixes", "Fixing Rattling Grilles, Imbalanced Fans, and Bearing Hum in Purifiers"],
    ["does an air purifier cool down a room", "Do Air Purifiers Cool a Room or Just Circulate Ambient Air?"],
    ["ultrafine particles 0.1 micron vs 0.3 micron mpss", "Why True HEPA Captures 0.1-Micron Particles Better Than 0.3-Micron MPPS"],
    ["uv-c light inside air purifiers effectiveness", "Does Internal UV-C Light Actually Improve Household Air Purifier Results?"],
    ["gasket leaks and bypass air in cheap purifiers", "Filter Gasket Seals: How Air Bypass Ruins Nominal HEPA Ratings"],
    ["why purifier fan speed surges in auto mode", "Why Auto Mode Surges When Cooking, Spraying Aerosol, or Using a Humidifier"],
    ["ultrasonic humidifier white dust clogging hepa filters", "Why Ultrasonic Humidifiers Trigger False PM2.5 Spikes and Clog HEPA Filters"],
    ["merv 13 box fan corsi rosenthal box vs commercial purifier", "Corsi-Rosenthal Box (MERV 13) vs Commercial HEPA Purifier: Cost & Noise"],
    ["photocatalytic oxidation peco vs carbon filtration", "PECO Oxidation vs Heavy Activated Carbon for Household Chemicals"],
  ],
  "air-quality-playbooks": [
    ["wildfire smoke indoor air purifier playbook", "Wildfire Smoke Season Playbook: Sealing Rooms, Fan Speed & Spare Filters"],
    ["spring allergy season air purifier routine", "Spring Pollen Allergy Routine: Bedroom Timing, Pre-Filters & Window Rules"],
    ["multi pet household air purifier maintenance schedule", "Multi-Pet Home Playbook: Managing Fur, Dander & Litter Odors Affordably"],
    ["winter dry air purifier and humidifier pairing", "Winter Air Playbook: Running a Purifier and Evaporative Humidifier Together"],
    ["nursery indoor air quality checklist for new parents", "Newborn Nursery Air Quality Checklist: Quiet CADR, Zero Ozone & Filter Care"],
    ["post renovation drywall dust and paint voc playbook", "Post-Renovation Clean-Air Playbook: Drywall Dust vs Paint VOC Strategy"],
    ["cooking smoke and gas stove pm2.5 mitigation", "Gas Stove & High-Heat Cooking Playbook: Range Hood + Carbon Purifier"],
    ["basement dampness mold spore control routine", "Damp Basement Playbook: Sequencing Dehumidification Before HEPA Filtration"],
    ["apartment neighbor smoke odor mitigation guide", "Apartment Odor Playbook: Blocking Hallway & Neighbor Cigarette Smoke"],
    ["home office focus and low co2 ventilation tips", "Home Office Air Playbook: Combining HEPA Filtration With Smart Ventilation"],
    ["asthma friendly bedroom air quality setup", "Asthma-Friendly Bedroom Setup: 5 ACH Sizing, Dust Control & Filter Seals"],
    ["seasonal filter swap calendar for year round homes", "The 12-Month Air Purifier Maintenance Calendar for Busy Households"],
    ["travel and hotel room portable air purifier checklist", "Travel & Short-Term Rental Air Quality Checklist: Compact Purifier Tips"],
    ["college dorm air quality and allergen setup", "College Dorm Air Quality Playbook: Shared Rooms, Dust & Quiet Sleep"],
    ["preparing your home air purifiers before flu season", "Fall & Winter Indoor Air Prep: Pre-Filter Deep Clean & Fresh HEPA Timing"],
  ],
};

const items = [];
let idCounter = 1;

// 1. 300 Model vs Model Comparisons
outerCompare: for (let i = 0; i < COMPARE_MODELS.length; i++) {
  for (let j = i + 1; j < COMPARE_MODELS.length; j++) {
    if (items.filter((x) => x.cluster === "model-vs-model-comparisons").length >= 300) break outerCompare;
    const a = COMPARE_MODELS[i];
    const b = COMPARE_MODELS[j];
    const slug = slugify(`${a}-vs-${b}-5-year-cost`);
    const title = `${a} vs ${b}: 1, 3 & 5-Year Ownership Cost Comparison`;
    items.push({
      id: `afb-${String(idCounter++).padStart(4, "0")}`,
      type: "transactional",
      cluster: "model-vs-model-comparisons",
      slug,
      primaryKeyword: `${a.toLowerCase()} vs ${b.toLowerCase()} 5 year cost`,
      searchIntentSummary: `Side-by-side 1, 3, and 5-year TCO, filter replacement cadence, and electricity comparison between ${a} and ${b}.`,
      title,
      targetTransactionalSlug: slug,
      amazonProductFocus: `${a} and ${b} air purifiers and replacement HEPA filters`,
      minWords: 1100,
      requiresImage: true,
      uniqueVisualBrief: `Two modern air purifiers (${a} and ${b}) in a clean residential living space`,
      status: "pending",
    });
  }
}

// 2. 300 Replacement Filter Guides (100 models * 3 distinct intents)
const FILTER_INTENTS = [
  {
    suffix: "replacement-filter-guide",
    kwSuffix: "replacement filter guide",
    titleFn: (m) => `${m} Replacement Filter Guide: OEM vs Multipack 5-Year Cost`,
    intentFn: (m) => `Exact replacement HEPA filter part numbers, OEM vs compatible multipacks, and annual filter cost for ${m}.`,
  },
  {
    suffix: "activated-carbon-filter-replacement",
    kwSuffix: "activated carbon filter replacement",
    titleFn: (m) => `${m} Activated Carbon Filter Replacement: Odor Stage Cost & Lifespan`,
    intentFn: (m) => `Replacement activated carbon filter options, odor/VOC lifespan, and replacement intervals for ${m}.`,
  },
  {
    suffix: "washable-pre-filter-replacement",
    kwSuffix: "pre filter replacement",
    titleFn: (m) => `${m} Pre-Filter Replacement & Pet Hair Upkeep Cost Guide`,
    intentFn: (m) => `Replacement and washable pre-filter wraps that extend main HEPA life on ${m}.`,
  },
];

for (const model of FILTER_MODELS_100) {
  for (const fi of FILTER_INTENTS) {
    const slug = slugify(`${model}-${fi.suffix}`);
    items.push({
      id: `afb-${String(idCounter++).padStart(4, "0")}`,
      type: "transactional",
      cluster: "replacement-filter-guides",
      slug,
      primaryKeyword: `${model.toLowerCase()} ${fi.kwSuffix}`,
      searchIntentSummary: fi.intentFn(model),
      title: fi.titleFn(model),
      targetTransactionalSlug: slug,
      amazonProductFocus: `${model} replacement HEPA and carbon filter packs`,
      minWords: 1100,
      requiresImage: true,
      uniqueVisualBrief: `Fresh HEPA and activated carbon replacement filter cartridge next to ${model} purifier`,
      status: "pending",
    });
  }
}

// 3. 240 Model Reviews & TCO Audits (120 models * 2 distinct angles)
for (const model of REVIEW_MODELS_120) {
  const slug1 = slugify(`${model}-5-year-ownership-cost-review`);
  items.push({
    id: `afb-${String(idCounter++).padStart(4, "0")}`,
    type: "transactional",
    cluster: "model-reviews-tco",
    slug: slug1,
    primaryKeyword: `${model.toLowerCase()} 5 year ownership cost review`,
    searchIntentSummary: `Full 5-year hardware, filter, and electricity audit plus buyer verdict for ${model}.`,
    title: `${model} Review: True 1, 3 & 5-Year Ownership Cost Audit`,
    targetTransactionalSlug: slug1,
    amazonProductFocus: `${model} air purifier and OEM replacement filter bundle`,
    minWords: 1100,
    requiresImage: true,
    uniqueVisualBrief: `${model} air purifier operating in a sunlit modern room`,
    status: "pending",
  });

  const slug2 = slugify(`${model}-annual-filter-electricity-cost`);
  items.push({
    id: `afb-${String(idCounter++).padStart(4, "0")}`,
    type: "transactional",
    cluster: "model-reviews-tco",
    slug: slug2,
    primaryKeyword: `${model.toLowerCase()} annual filter and electricity cost`,
    searchIntentSummary: `Annual replacement filter budget and 24/7 kWh electricity cost breakdown for ${model}.`,
    title: `${model} Annual Filter & Electricity Cost: Is It Expensive to Run?`,
    targetTransactionalSlug: slug1,
    amazonProductFocus: `${model} replacement filter multipacks and Energy Star purifier alternatives`,
    minWords: 1100,
    requiresImage: true,
    uniqueVisualBrief: `${model} purifier positioned near an interior wall outlet in a clean room`,
    status: "pending",
  });
}

// 4. 220 Room Size Buyer's Guides (22 rooms * 10 angles)
for (const room of ROOM_TYPES) {
  for (const angle of ROOM_ANGLES) {
    const slug = slugify(`best-air-purifier-for-${room}-${angle.key}`);
    items.push({
      id: `afb-${String(idCounter++).padStart(4, "0")}`,
      type: "transactional",
      cluster: "room-size-buyers-guides",
      slug,
      primaryKeyword: `best air purifier for ${room.toLowerCase()} ${angle.key.toLowerCase()}`,
      searchIntentSummary: `Commercial buyer's guide for a ${room} prioritizing ${angle.desc} and 5-year TCO.`,
      title: `Best Air Purifiers for a ${room} (${angle.key} Picks & 5-Year Cost)`,
      targetTransactionalSlug: slug,
      amazonProductFocus: `${room} HEPA air purifiers (${angle.key})`,
      minWords: 1100,
      requiresImage: true,
      uniqueVisualBrief: `Clean ${room.toLowerCase()} interior featuring a modern HEPA air purifier`,
      status: "pending",
    });
  }
}

// 5. 220 Pollutant & Use-Case Guides (22 pollutants * 10 angles)
for (const pol of POLLUTANTS) {
  for (const angle of POLLUTANT_ANGLES) {
    const slug = slugify(`best-air-purifier-for-${pol}-${angle.key}`);
    items.push({
      id: `afb-${String(idCounter++).padStart(4, "0")}`,
      type: "transactional",
      cluster: "pollutant-use-case-guides",
      slug,
      primaryKeyword: `best air purifier for ${pol.toLowerCase()} ${angle.key.toLowerCase()}`,
      searchIntentSummary: `Commercial buyer's guide targeting ${pol} with ${angle.desc} and 5-year filter cost comparison.`,
      title: `Best Air Purifiers for ${pol} (${angle.key} Options & Filter Cost)`,
      targetTransactionalSlug: slug,
      amazonProductFocus: `${pol} HEPA and carbon air purifiers (${angle.key})`,
      minWords: 1100,
      requiresImage: true,
      uniqueVisualBrief: `Residential room equipped with an air purifier targeting ${pol.toLowerCase()}`,
      status: "pending",
    });
  }
}

// 6. 220 Budget & Low-Operating-Cost Guides (22 budget angles * 10 profiles)
for (const bAngle of BUDGET_ANGLES) {
  for (const prof of BUDGET_PROFILES) {
    const slug = slugify(`best-air-purifiers-${bAngle}-for-${prof}`);
    items.push({
      id: `afb-${String(idCounter++).padStart(4, "0")}`,
      type: "transactional",
      cluster: "budget-low-cost-guides",
      slug,
      primaryKeyword: `best air purifiers ${bAngle.toLowerCase()} for ${prof.toLowerCase()}`,
      searchIntentSummary: `Low-operating-cost purifier comparison (${bAngle}) tailored for ${prof} with 1, 3, and 5-year TCO math.`,
      title: `Best Air Purifiers ${bAngle} for ${prof}: 5-Year Budget Rankings`,
      targetTransactionalSlug: slug,
      amazonProductFocus: `Budget ${bAngle} air purifiers and low-cost filter packs for ${prof}`,
      minWords: 1100,
      requiresImage: true,
      uniqueVisualBrief: `Value-focused HEPA air purifier in a ${prof.toLowerCase()} home setting`,
      status: "pending",
    });
  }
}

// Map a fallback transactional slug per informational cluster
const transactionalSlugsByCluster = {
  "filter-compatibility-care": items.find((x) => x.cluster === "replacement-filter-guides").slug,
  "cost-and-energy-math": items.find((x) => x.cluster === "model-vs-model-comparisons").slug,
  "room-sizing-airflow": items.find((x) => x.cluster === "room-size-buyers-guides").slug,
  "filtration-tech-troubleshooting": items.find((x) => x.cluster === "pollutant-use-case-guides").slug,
  "air-quality-playbooks": items.find((x) => x.cluster === "budget-low-cost-guides").slug,
};

// 7. 100 Informational Articles (NO images)
for (const [cluster, list] of Object.entries(INFO_TOPICS)) {
  for (const [kw, title] of list) {
    const slug = slugify(kw);
    items.push({
      id: `afb-${String(idCounter++).padStart(4, "0")}`,
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Educational guide answering '${kw}' with formulas, data tables, and zero fluff.`,
      title,
      targetTransactionalSlug: transactionalSlugsByCluster[cluster],
      amazonProductFocus: `Recommended purifier and replacement filter kit related to ${kw}`,
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
      status: "pending",
    });
  }
}

// Write compact 1-line-per-object JSON array
const lines = ["["];
items.forEach((item, idx) => {
  const comma = idx < items.length - 1 ? "," : "";
  lines.push(JSON.stringify(item) + comma);
});
lines.push("]");
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");

const txCount = items.filter((x) => x.type === "transactional").length;
const infoCount = items.filter((x) => x.type === "informational").length;
console.log(`Generated ${OUT_PATH}: ${items.length} total (${txCount} transactional, ${infoCount} informational)`);
