import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Air Purifier Learning Guides & Cost Math Directory",
  description:
    "Browse all technical guides on HEPA vs H13 filtration, replacement filter compatibility, CADR room sizing, and 5-year electricity math.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesDirectoryPage() {
  const index = getAllArticleIndex();
  const infoArticles = index.filter((a) => a.type === "informational");
  const infoClusters = CLUSTERS.filter((c) => c.type === "informational");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
          Technical &amp; Cost Playbooks
        </span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          Air Purifier Learning Guides
        </h1>
        <p className="mt-3 text-base text-[#4b5563]">
          Deep-dive educational guides covering filter part-number compatibility, kWh electricity
          math, CADR room-sizing formulas, and seasonal air quality playbooks.
        </p>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {infoClusters.map((c) => (
          <Link
            key={c.id}
            href={`/category/${c.id}/`}
            className="rounded-2xl border border-[#dce6e3] bg-white p-5 shadow-sm transition hover:border-[#0d9488]"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
              {c.targetCount} Guides
            </span>
            <h2 className="font-display mt-1 text-lg font-bold text-[#111827]">{c.name}</h2>
            <p className="mt-1.5 text-xs text-[#4b5563]">{c.description}</p>
          </Link>
        ))}
      </div>

      {infoArticles.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[#111827]">
            Published Learning Guides ({infoArticles.length})
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {infoArticles.slice(0, 60).map((a) => (
              <Link
                key={a.slug}
                href={`/${a.slug}/`}
                className="rounded-2xl border border-[#dce6e3] bg-white p-5 shadow-sm transition hover:border-[#0d9488]"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6b7280]">
                  {a.cluster.replace(/-/g, " ")}
                </span>
                <h3 className="font-display mt-1.5 text-base font-bold text-[#111827]">
                  {a.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[#4b5563]">{a.metaDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
