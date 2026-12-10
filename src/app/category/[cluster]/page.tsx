import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CLUSTER_PRODUCT_DEFAULTS } from "@/lib/amazon";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  const canonical = `${SITE_URL}/category/${def.id}/`;
  return {
    title: def.name,
    description: def.description,
    alternates: { canonical },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();

  const articles = getAllArticleIndex().filter((a) => a.cluster === def.id);
  const defaultProduct =
    CLUSTER_PRODUCT_DEFAULTS[def.id] || CLUSTER_PRODUCT_DEFAULTS["model-vs-model-comparisons"];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-[#4b5563]">
        <Link href="/" className="hover:text-[#0f4c5c]">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#111827]">{def.name}</span>
      </nav>

      <header className="rounded-3xl border border-[#dce6e3] bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-flex rounded-full bg-[#ccfbf1] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0f4c5c]">
          {def.type === "transactional" ? "Buyer's Guides & TCO" : "Educational Guides"}
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          {def.name}
        </h1>
        <p className="mt-2 max-w-3xl text-base text-[#4b5563]">{def.description}</p>
      </header>

      <div className="mt-8">
        <AmazonProductCard product={defaultProduct} compact />
      </div>

      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-[#111827]">
          Guides in this Category ({articles.length})
        </h2>

        {articles.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-[#dce6e3] bg-white p-6 text-sm text-[#4b5563]">
            Articles in this category are being published in batches. Check back shortly.
          </p>
        ) : (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <Link
                key={a.slug}
                href={`/${a.slug}/`}
                className="spot group flex flex-col overflow-hidden rounded-2xl border border-[#dce6e3] bg-white shadow-sm transition hover:border-[#0d9488]"
              >
                {a.type === "transactional" && a.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#eef4f2]">
                    <img
                      src={a.image}
                      alt={a.title}
                      width={600}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-bold text-[#111827] group-hover:text-[#0f4c5c]">
                    {a.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[#4b5563]">{a.metaDescription}</p>
                  <span className="mt-auto pt-3 text-xs font-bold text-[#0f4c5c]">
                    Read {a.wordCount.toLocaleString("en-US")} words →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
