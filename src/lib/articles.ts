import fs from "node:fs";
import path from "node:path";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleProduct {
  name: string;
  badge?: string;
  bestFor: string;
  keySpecs: string[];
  pros: string[];
  cons: string[];
  analysis: string;
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  priceRange?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleData {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  directAnswer: string;
  comparisonTable?: ArticleTable;
  products?: ArticleProduct[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs?: string[];
}

export interface ArticleIndexEntry {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  targetTransactionalSlug: string;
  wordCount: number;
  image?: string | null;
  readTime: string;
  updatedAt: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");
const INDEX_FILE = path.join(process.cwd(), "data", "articles-index.json");

let cachedIndex: ArticleIndexEntry[] | null = null;

export function getAllArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw) as ArticleData;
  } catch {
    return null;
  }
}

export function getAllArticleIndex(): ArticleIndexEntry[] {
  if (cachedIndex) return cachedIndex;

  if (fs.existsSync(INDEX_FILE)) {
    try {
      const raw = fs.readFileSync(INDEX_FILE, "utf8");
      const parsed = JSON.parse(raw) as ArticleIndexEntry[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        cachedIndex = parsed;
        return cachedIndex;
      }
    } catch {
      // fall through to directory scan
    }
  }

  const slugs = getAllArticleSlugs();
  const entries: ArticleIndexEntry[] = [];
  for (const slug of slugs) {
    const a = getArticleBySlug(slug);
    if (!a) continue;
    entries.push({
      slug: a.slug,
      type: a.type,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      targetTransactionalSlug: a.targetTransactionalSlug,
      wordCount: a.wordCount,
      image: a.type === "transactional" ? a.image || null : null,
      readTime: a.readTime,
      updatedAt: a.updatedAt,
    });
  }
  cachedIndex = entries;
  return entries;
}

export function getFeaturedTransactional(limit = 6): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.type === "transactional" && Boolean(a.image))
    .slice(0, limit);
}

export function getFeaturedInformational(limit = 6): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.type === "informational")
    .slice(0, limit);
}
