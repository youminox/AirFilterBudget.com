import Link from "next/link";
import type { ArticleData, ArticleIndexEntry } from "@/lib/articles";
import { CLUSTER_PRODUCT_DEFAULTS } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";
import ReadingProgress from "@/components/ReadingProgress";

export default function ArticleLayout({
  article,
  relatedArticles,
  targetTransactional,
}: {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
  targetTransactional?: ArticleIndexEntry | null;
}) {
  const clusterDef = getClusterById(article.cluster);
  const defaultProduct =
    CLUSTER_PRODUCT_DEFAULTS[article.cluster] ||
    CLUSTER_PRODUCT_DEFAULTS["model-vs-model-comparisons"];
  const isTransactional = article.type === "transactional";
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterDef?.name || article.cluster,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Organization", name: SITE_DOMAIN, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_DOMAIN, url: SITE_URL },
    ...(isTransactional && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
  };

  const faqLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  const itemListLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
      {itemListLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
        />
      )}

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#4b5563]"
      >
        <Link href="/" className="hover:text-[#0f4c5c]">
          Home
        </Link>
        <span>/</span>
        <Link href={`/category/${article.cluster}/`} className="hover:text-[#0f4c5c]">
          {clusterDef?.shortName || article.cluster}
        </Link>
        <span>/</span>
        <span className="truncate font-medium text-[#111827]">{article.title}</span>
      </nav>

      {/* Header */}
      <header className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
          <span className="rounded-full bg-[#0f4c5c] px-3 py-1 text-white">
            {isTransactional ? "5-Year Cost & Buyer's Guide" : "Air Quality & TCO Guide"}
          </span>
          <span className="rounded-full bg-[#eef4f2] px-3 py-1 text-[#0f4c5c]">
            {clusterDef?.shortName || article.cluster}
          </span>
          <span className="text-[#6b7280]">
            {article.readTime} · {article.wordCount.toLocaleString("en-US")} words
          </span>
        </div>

        <h1 className="font-display mt-4 text-3xl font-extrabold leading-tight text-[#111827] sm:text-4xl">
          {article.title}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-[#4b5563]">
          {article.metaDescription}
        </p>

        {/* Direct Answer Box (Featured Snippet / AI Overview) */}
        <div className="mt-6 rounded-2xl border border-[#0d9488]/25 bg-[#f0fdfa] p-4 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0f4c5c]">
            Quick Answer
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#111827] sm:text-base">
            {article.directAnswer}
          </p>
        </div>

        {/* Transactional ONLY: Realistic WebP Image (< 100 KB) */}
        {isTransactional && article.image && (
          <figure className="mt-6 overflow-hidden rounded-2xl border border-[#dce6e3] bg-[#f6faf9]">
            <img
              src={article.image}
              alt={article.imageAlt || article.title}
              width={article.imageWidth || 1200}
              height={article.imageHeight || 800}
              className="h-auto w-full object-cover"
            />
          </figure>
        )}
      </header>

      {/* Above-the-fold Comparison / Data Table */}
      {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
        <section className="mt-8 rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#111827] sm:text-2xl">
            {article.comparisonTable.caption || "At-a-Glance Cost & Spec Comparison"}
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#dce6e3] bg-[#f6faf9] text-xs uppercase tracking-wider text-[#4b5563]">
                  {article.comparisonTable.headers.map((h, idx) => (
                    <th key={idx} className="px-4 py-3 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef3f1]">
                {article.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#f6faf9]/60">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-[#111827]" : "text-[#374151]"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Transactional Product Reviews */}
      {isTransactional && article.products && article.products.length > 0 && (
        <section className="mt-8 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#111827]">
            Detailed Model & Filter Cost Breakdown
          </h2>
          {article.products.map((prod, idx) => (
            <div
              key={idx}
              className="spot rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#0f4c5c] px-3 py-1 text-xs font-bold text-white">
                    #{idx + 1}
                  </span>
                  {prod.badge && (
                    <span className="rounded-full bg-[#ccfbf1] px-3 py-1 text-xs font-bold text-[#0f4c5c]">
                      {prod.badge}
                    </span>
                  )}
                </div>
                {prod.priceRange && (
                  <span className="text-xs font-semibold text-[#4b5563]">
                    Est. Price: <strong className="text-[#111827]">{prod.priceRange}</strong>
                  </span>
                )}
              </div>

              <h3 className="font-display mt-3 text-xl font-bold text-[#111827] sm:text-2xl">
                {prod.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#0d9488]">Best for: {prod.bestFor}</p>

              <p className="mt-3 text-base leading-relaxed text-[#374151]">{prod.analysis}</p>

              {prod.keySpecs && prod.keySpecs.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {prod.keySpecs.map((spec, sIdx) => (
                    <span
                      key={sIdx}
                      className="rounded-lg border border-[#dce6e3] bg-[#f6faf9] px-3 py-1 text-xs font-medium text-[#374151]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#f0fdfa] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0f4c5c]">Pros</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#111827]">
                    {prod.pros.map((pro, pIdx) => (
                      <li key={pIdx}>+ {pro}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-[#fff7ed] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">Cons</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#111827]">
                    {prod.cons.map((con, cIdx) => (
                      <li key={cIdx}>– {con}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#eef3f1] pt-4">
                <span className="text-xs text-[#6b7280]">
                  Geo-routed Amazon link (US / Spain)
                </span>
                <AmazonButton
                  queryUS={prod.queryUS}
                  queryES={prod.queryES}
                  asinUS={prod.asinUS}
                  asinES={prod.asinES}
                  label={`Check ${prod.name} on Amazon`}
                />
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Main Content Sections */}
      <div className="mt-8 space-y-6">
        {article.sections.map((sec, idx) => (
          <section
            key={idx}
            className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8"
          >
            <h2 className="font-display text-xl font-bold text-[#111827] sm:text-2xl">
              {sec.heading}
            </h2>
            <div className="mt-3 space-y-4 text-base leading-relaxed text-[#374151]">
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="mt-4 space-y-2 rounded-2xl bg-[#f6faf9] p-4 text-sm text-[#111827]">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0d9488]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Buyer's Guide (Transactional) */}
      {isTransactional && article.buyersGuide && (
        <section className="mt-8 rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#111827] sm:text-2xl">
            {article.buyersGuide.heading}
          </h2>
          <div className="mt-3 space-y-4 text-base leading-relaxed text-[#374151]">
            {article.buyersGuide.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Contextual Amazon Product Card (Present on ALL pages) */}
      <div className="mt-8">
        <AmazonProductCard product={defaultProduct} />
      </div>

      {/* Calculator CTA */}
      <div className="mt-8 rounded-3xl bg-[#09323d] p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Run Your Own Numbers
            </p>
            <h2 className="font-display mt-1 text-xl font-bold sm:text-2xl">
              Calculate 1, 3 & 5-Year Purifier Cost
            </h2>
            <p className="mt-1 text-sm text-teal-100/85">
              Compare unit price, replacement filter packs, and daily kWh side-by-side.
            </p>
          </div>
          <Link
            href="/calculator/"
            className="shine shrink-0 rounded-full bg-[#0d9488] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-[#0f766e]"
          >
            Open Cost Calculator
          </Link>
        </div>
      </div>

      {/* FAQs */}
      {article.faqs && article.faqs.length > 0 && (
        <section className="mt-8 rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#111827] sm:text-2xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4">
            {article.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-[#eef3f1] bg-[#f6faf9] p-4">
                <h3 className="font-display text-base font-bold text-[#111827]">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Internal Silo Interlinking */}
      {(targetTransactional || relatedArticles.length > 0) && (
        <section className="mt-8 rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#111827]">
            Related {clusterDef?.shortName || "Purifier"} Guides
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {targetTransactional && targetTransactional.slug !== article.slug && (
              <Link
                href={`/${targetTransactional.slug}/`}
                className="rounded-2xl border border-[#0d9488]/30 bg-[#f0fdfa] p-4 transition hover:border-[#0d9488]"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f4c5c]">
                  Recommended Comparison
                </span>
                <p className="font-display mt-1 text-base font-bold text-[#111827]">
                  {targetTransactional.title}
                </p>
              </Link>
            )}
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}/`}
                className="rounded-2xl border border-[#dce6e3] bg-[#f6faf9] p-4 transition hover:border-[#0d9488]"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6b7280]">
                  {rel.type === "transactional" ? "Buyer's Guide" : "Cost & Tech Guide"}
                </span>
                <p className="font-display mt-1 text-base font-bold text-[#111827]">
                  {rel.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
