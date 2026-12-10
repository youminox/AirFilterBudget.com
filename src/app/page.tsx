import Link from "next/link";
import PurifierCostCalculator from "@/components/PurifierCostCalculator";
import SplitHeading from "@/components/SplitHeading";
import AmazonProductCard from "@/components/AmazonProductCard";
import { AIR_FILTER_CATALOG } from "@/lib/amazon";
import { getFeaturedInformational, getFeaturedTransactional } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export default function HomePage() {
  const featuredTransactional = getFeaturedTransactional(6);
  const featuredInformational = getFeaturedInformational(6);

  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_DOMAIN} 1, 3 & 5-Year Air Purifier Cost Calculator`,
    url: `${SITE_URL}/`,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppLd) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#09323d] via-[#0f4c5c] to-[#0d9488] px-6 py-12 text-white shadow-xl sm:px-10 sm:py-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-100 backdrop-blur-sm">
            True 5-Year Purifier Ownership Economics
          </span>
          <SplitHeading
            as="h1"
            className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-5xl"
          >
            Don&apos;t Let Cheap Purifier Sticker Prices Fool You.
          </SplitHeading>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-teal-50/90 sm:text-lg">
            Compare any two air purifiers across <strong>1, 3, and 5 years</strong>. Our
            calculator adds the upfront unit price, every replacement HEPA/carbon filter, and daily
            electricity—showing the exact month a budget machine becomes more expensive.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#calculator"
              data-magnetic
              className="shine rounded-full bg-white px-6 py-3 text-sm font-bold text-[#09323d] shadow-md transition hover:bg-teal-50"
            >
              Launch 5-Year Calculator
            </a>
            <Link
              href="/category/replacement-filter-guides/"
              className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Find Replacement Filters
            </Link>
          </div>
        </div>

        {/* Key Metrics Strip */}
        <div className="mt-10 grid gap-4 border-t border-white/15 pt-7 sm:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-extrabold sm:text-3xl">65% – 78%</p>
            <p className="text-xs text-teal-100/80">
              Share of 5-year purifier cost spent on replacement filters &amp; electricity
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold sm:text-3xl">1 · 3 · 5 Yrs</p>
            <p className="text-xs text-teal-100/80">
              Side-by-side break-even modeling down to the exact month
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold sm:text-3xl">1,600+ Guides</p>
            <p className="text-xs text-teal-100/80">
              Model comparisons, filter part-number directories, and room-sizing math
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 1/3/5-Year Purifier TCO Calculator */}
      <div className="mt-10" data-reveal>
        <PurifierCostCalculator />
      </div>

      {/* Featured Transactional Guides WITH Real WebP Photos */}
      <section className="mt-14" data-reveal>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
              Featured Buyer&apos;s Guides &amp; TCO Matchups
            </span>
            <h2 className="font-display mt-1 text-2xl font-extrabold text-[#111827] sm:text-3xl">
              Popular Purifier &amp; Filter Cost Comparisons
            </h2>
          </div>
          <Link
            href="/category/model-vs-model-comparisons/"
            className="text-sm font-bold text-[#0f4c5c] hover:underline"
          >
            Browse all comparisons →
          </Link>
        </div>

        {featuredTransactional.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTransactional.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="spot group flex flex-col overflow-hidden rounded-2xl border border-[#dce6e3] bg-white shadow-sm transition hover:border-[#0d9488]"
              >
                {item.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#eef4f2]">
                    <img
                      src={item.image}
                      alt={item.title}
                      width={600}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9488]">
                    {item.cluster.replace(/-/g, " ")}
                  </span>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-[#111827] group-hover:text-[#0f4c5c]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#4b5563]">{item.metaDescription}</p>
                  <span className="mt-auto pt-4 text-xs font-bold text-[#0f4c5c]">
                    Read {item.wordCount.toLocaleString("en-US")}-word analysis →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-[#dce6e3] bg-white p-6 text-sm text-[#4b5563]">
            Featured transactional guides with photos will appear here as soon as the pilot batch completes.
          </div>
        )}
      </section>

      {/* Cluster Directory */}
      <section className="mt-14" data-reveal>
        <h2 className="font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
          Explore by Topic &amp; Room Requirement
        </h2>
        <p className="mt-1.5 text-sm text-[#4b5563]">
          Organized into clean silos so you can jump straight to a model comparison, exact filter code,
          room-size guide, or operating-cost formula.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="spot rounded-2xl border border-[#dce6e3] bg-white p-5 shadow-sm transition hover:border-[#0d9488]"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    c.type === "transactional"
                      ? "bg-[#ccfbf1] text-[#0f4c5c]"
                      : "bg-[#eef4f2] text-[#4b5563]"
                  }`}
                >
                  {c.type === "transactional" ? "Buyer's Guides" : "Learning Guides"}
                </span>
                <span className="text-xs font-semibold text-[#6b7280]">{c.targetCount} guides</span>
              </div>
              <h3 className="font-display mt-3 text-lg font-bold text-[#111827]">{c.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4b5563]">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Informational Guides Spotlight */}
      {featuredInformational.length > 0 && (
        <section className="mt-14" data-reveal>
          <div className="flex items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
                Zero-Fluff Technical Guides
              </span>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-[#111827]">
                Filter Math, CADR Sizing &amp; Maintenance
              </h2>
            </div>
            <Link href="/guides/" className="text-sm font-bold text-[#0f4c5c] hover:underline">
              All learning guides →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredInformational.map((info) => (
              <Link
                key={info.slug}
                href={`/${info.slug}/`}
                className="rounded-2xl border border-[#dce6e3] bg-white p-5 shadow-sm transition hover:border-[#0d9488]"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6b7280]">
                  {info.cluster.replace(/-/g, " ")}
                </span>
                <h3 className="font-display mt-1.5 text-base font-bold text-[#111827]">
                  {info.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[#4b5563]">{info.metaDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Top Recommendation Box */}
      <div className="mt-14" data-reveal>
        <AmazonProductCard product={AIR_FILTER_CATALOG.COWAY_AP1512HH} />
      </div>
    </div>
  );
}
