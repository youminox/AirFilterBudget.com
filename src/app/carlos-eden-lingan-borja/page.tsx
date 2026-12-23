import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Site Owner & Publisher",
  description: `Official ownership, editorial governance, and transparency profile of CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder and publisher of ${SITE_DOMAIN}.`,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) | ${SITE_DOMAIN}`,
    description: `Meet the legal owner and editorial director behind ${SITE_DOMAIN}'s 1, 3, and 5-year air purifier ownership cost calculator and replacement filter guides.`,
  },
};

const ownerSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${CANONICAL_URL}#profilepage`,
  url: CANONICAL_URL,
  name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  description: `Official publisher identity, editorial standards, and direct contact information for ${SITE_DOMAIN}.`,
  inLanguage: "en-US",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    "@id": `${CANONICAL_URL}#person`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    jobTitle: "Founder, Legal Owner & Editorial Director",
    description:
      "Digital entrepreneur, independent publisher, and creator of data-driven consumer cost calculators including AirFilterBudget.com.",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
    knowsAbout: [
      "Air purifier total cost of ownership",
      "HEPA and activated carbon filter economics",
      "Indoor air quality product research",
      "Digital publishing and consumer calculators",
    ],
  },
};

export default function OwnerProfilePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerSchema) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs font-medium text-[#4b5563]">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[#0f4c5c] hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-[#0f4c5c] font-semibold">Owner &amp; Publisher</li>
        </ol>
      </nav>

      {/* Variant 1: Full-width Editorial Header Banner */}
      <section className="overflow-hidden rounded-3xl border border-[#0f4c5c]/20 bg-gradient-to-br from-[#09323d] via-[#0f4c5c] to-[#0d6e6e] p-8 text-white shadow-md sm:p-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-100">
              Official Ownership &amp; E-E-A-T Disclosure
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              CARLOS EDEN LINGAN BORJA
            </h1>
            <p className="mt-2 font-display text-lg font-medium text-teal-200">
              Better known as Charlie Lingan · Founder, Legal Owner &amp; Editorial Director of{" "}
              {SITE_DOMAIN}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-teal-50/90 sm:text-base">
              This disclosure confirms full legal ownership, editorial accountability, and direct
              publisher contact details for {SITE_DOMAIN} in accordance with Google E-E-A-T
              transparency principles, Google AdSense publisher policies, and the Amazon Associates
              Operating Agreement.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3 lg:flex-col lg:items-end">
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-xs backdrop-blur-sm">
              <p className="uppercase tracking-wider text-teal-200/80">Base of Operations</p>
              <p className="mt-0.5 text-sm font-bold text-white">{LEGAL_OWNER.location}</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-xs backdrop-blur-sm">
              <p className="uppercase tracking-wider text-teal-200/80">Official Contact</p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-0.5 block text-sm font-bold text-teal-100 underline decoration-teal-300/60 underline-offset-2 hover:text-white"
              >
                info@charlielingan.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Editorial Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Primary Content Column (8 cols) */}
        <div className="space-y-8 lg:col-span-8">
          {/* (a) Clear Owner Identity & Governance */}
          <section className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#111827]">
              Legal Ownership &amp; Editorial Accountability
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#374151] sm:text-base">
              <p>
                <strong>{SITE_DOMAIN}</strong> is independently owned, published, and managed by{" "}
                <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>. As the
                sole legal owner and editorial director behind this domain, he oversees the
                methodology of our cost-of-ownership calculators, the verification of replacement
                filter specifications, and all published buying guides.
              </p>
              <p>
                Every comparison table, wattage calculation, and filter-replacement schedule on{" "}
                {SITE_DOMAIN} is maintained under strict editorial independence. Our participation in{" "}
                <strong>Google AdSense</strong> and the{" "}
                <strong>Amazon Associates Program</strong> (operating under the Amazon Associates
                Operating Agreement) helps keep our calculators free to use without paywalls, while
                never influencing how air purifiers are ranked or which replacement filter math wins
                over a 1-, 3-, or 5-year ownership horizon.
              </p>
            </div>
          </section>

          {/* (b) Real Purpose Adapted to AirFilterBudget.com */}
          <section className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#111827]">
              Why AirFilterBudget.com Was Created
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#374151] sm:text-base">
              <p>
                Most shoppers buy an air purifier based on its upfront sticker price, only to
                discover six months later that proprietary True HEPA and activated carbon cartridges
                cost nearly as much as the machine itself every year. Running a unit continuously for
                smoke, pet dander, or seasonal allergies also adds measurable kilowatt-hour charges
                that rarely appear on retail product pages.
              </p>
              <p>
                {SITE_DOMAIN} was built to solve that exact blind spot. By combining verified retail
                hardware prices, manufacturer-recommended filter swap intervals, aftermarket
                compatibility checks, CADR room-sizing formulas, and 24/7 electricity math, our
                tools reveal the real 1-, 3-, and 5-year total cost of ownership before you buy. The
                goal is practical and reader-first: clear numbers, transparent assumptions, and
                honest trade-offs that save households money over the lifespan of every machine.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#dce6e3] bg-[#f6faf9] p-4">
                <p className="font-display text-sm font-bold text-[#0f4c5c]">1 / 3 / 5-Year TCO</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                  Hardware + replacement HEPA/carbon filters + daily electricity side by side.
                </p>
              </div>
              <div className="rounded-2xl border border-[#dce6e3] bg-[#f6faf9] p-4">
                <p className="font-display text-sm font-bold text-[#0f4c5c]">Verified Filter SKUs</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                  Model-exact cartridge references to prevent costly compatibility mistakes.
                </p>
              </div>
              <div className="rounded-2xl border border-[#dce6e3] bg-[#f6faf9] p-4">
                <p className="font-display text-sm font-bold text-[#0f4c5c]">CADR &amp; kWh Math</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                  Room-size airflow calculations paired with realistic fan-speed wattage profiles.
                </p>
              </div>
            </div>
          </section>

          {/* (e) Contextual Reference to Official Website (SINGLE external dofollow link) */}
          <section className="rounded-3xl border border-[#0d9488]/25 bg-[#f0fdfa] p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0f4c5c]">
              Broader Digital Portfolio &amp; Official Personal Website
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1f2937] sm:text-base">
              Beyond indoor air quality and home-appliance cost modeling on {SITE_DOMAIN}, readers,
              partners, and journalists who wish to explore the complete entrepreneurial background,
              digital publishing portfolio, and independent projects led by{" "}
              <a
                href="https://charlielingan.com"
                className="font-semibold text-[#0f4c5c] underline decoration-[#0d9488] decoration-2 underline-offset-2 hover:text-[#0d9488]"
              >
                Charlie Lingan
              </a>{" "}
              can visit his official personal website directly.
            </p>
          </section>
        </div>

        {/* Sidebar Column (4 cols) */}
        <aside className="space-y-6 lg:col-span-4">
          {/* (c) Business Trajectory Credential Card (ZERO external links to brands) */}
          <section className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm">
            <span className="inline-block rounded-full bg-[#ccfbf1] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0f4c5c]">
              Business Trajectory
            </span>
            <h2 className="mt-3 font-display text-xl font-bold text-[#111827]">
              Entrepreneurial Track Record
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4b5563]">
              Charlie Lingan is a digital entrepreneur and founder with a hands-on track record
              building structured commercial ventures and specialized online publications. His
              business trajectory includes the creation and leadership of established brands such as:
            </p>

            <ul className="mt-4 space-y-3">
              <li className="rounded-2xl border border-[#dce6e3] bg-[#f6faf9] px-4 py-3">
                <p className="font-display text-sm font-bold text-[#111827]">You Minox</p>
                <p className="mt-0.5 text-xs text-[#4b5563]">
                  Digital brand &amp; e-commerce venture reference
                </p>
              </li>
              <li className="rounded-2xl border border-[#dce6e3] bg-[#f6faf9] px-4 py-3">
                <p className="font-display text-sm font-bold text-[#111827]">Venzzio</p>
                <p className="mt-0.5 text-xs text-[#4b5563]">
                  Commercial project &amp; brand development milestone
                </p>
              </li>
              <li className="rounded-2xl border border-[#dce6e3] bg-[#f6faf9] px-4 py-3">
                <p className="font-display text-sm font-bold text-[#111827]">Proflimsa</p>
                <p className="mt-0.5 text-xs text-[#4b5563]">
                  Operational business and industry leadership reference
                </p>
              </li>
            </ul>
          </section>

          {/* (d) Direct Official Contact Card */}
          <section className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm">
            <span className="inline-block rounded-full bg-[#fef3c7] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#92400e]">
              Direct Contact
            </span>
            <h2 className="mt-3 font-display text-xl font-bold text-[#111827]">
              Questions, Corrections &amp; Inquiries
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4b5563]">
              Spotted an updated filter part number, a manufacturer wattage revision, or want to
              discuss editorial feedback or commercial collaboration? Write directly to the
              publisher:
            </p>

            <div className="mt-4 rounded-2xl border border-[#0f4c5c]/20 bg-[#f6faf9] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4b5563]">
                Official Email
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 block break-all font-display text-base font-bold text-[#0f4c5c] underline decoration-[#0d9488] underline-offset-2 hover:text-[#0d9488]"
              >
                info@charlielingan.com
              </a>
            </div>

            <div className="mt-5 border-t border-[#dce6e3] pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6b7280]">
                Key Site Resources
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-[#0f4c5c]">
                <li>
                  <Link href="/calculator/" className="font-medium hover:underline">
                    1, 3 &amp; 5-Year Cost Calculator →
                  </Link>
                </li>
                <li>
                  <Link href="/affiliate-disclosure/" className="font-medium hover:underline">
                    Amazon Affiliate Disclosure →
                  </Link>
                </li>
                <li>
                  <Link href="/legal-notice/" className="font-medium hover:underline">
                    Legal Notice →
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy/" className="font-medium hover:underline">
                    Privacy Policy →
                  </Link>
                </li>
              </ul>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
