import type { Metadata } from "next";
import PurifierCostCalculator from "@/components/PurifierCostCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { AIR_FILTER_CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "1, 3 & 5-Year Air Purifier Cost Calculator",
  description:
    "Compare two air purifiers over 1, 3, and 5 years by combining unit price, replacement HEPA/carbon filter intervals, and daily electricity usage.",
  alternates: { canonical: `${SITE_URL}/calculator/` },
};

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
          {SITE_DOMAIN} Ownership Tool
        </span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          Air Purifier 1, 3 &amp; 5-Year Total Cost Calculator
        </h1>
        <p className="mt-3 text-base text-[#4b5563]">
          Enter the upfront price, replacement filter cost, filter lifespan in months, and average
          wattage for any two purifiers to see the exact break-even month.
        </p>
      </header>

      <PurifierCostCalculator />

      <section className="mt-10 rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#111827]">
          How We Calculate 5-Year Air Purifier Ownership Cost
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#374151]">
          <p>
            <strong>1. Hardware Cost:</strong> The upfront purchase price of the air purifier unit
            (which includes the first factory-installed HEPA and carbon filter).
          </p>
          <p>
            <strong>2. Replacement Filter Cost:</strong> Number of replacement filter sets required
            over 12, 36, or 60 months based on your chosen replacement interval, multiplied by the
            retail price of each filter pack.
          </p>
          <p>
            <strong>3. Electricity Cost:</strong>{" "}
            <code>(Average Watts × Hours/Day × 365 ÷ 1,000) × Years × $/kWh</code>. Running a 45W
            purifier 24/7 at $0.16/kWh adds roughly $63/year ($315 over 5 years), while an Eco-mode
            22W unit adds only ~$31/year.
          </p>
        </div>
      </section>

      <div className="mt-8">
        <AmazonProductCard product={AIR_FILTER_CATALOG.FILTER_MULTIPACK_GENERIC} />
      </div>
    </div>
  );
}
