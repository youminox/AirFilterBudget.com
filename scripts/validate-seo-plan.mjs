#!/usr/bin/env node
/**
 * Strict SEO & Anti-Cannibalization Validator for data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const items = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];
const txItems = items.filter((x) => x.type === "transactional");
const infoItems = items.filter((x) => x.type === "informational");

if (txItems.length !== 1500) {
  errors.push(`Expected 1500 transactional items, got ${txItems.length}`);
}
if (infoItems.length !== 100) {
  errors.push(`Expected 100 informational items, got ${infoItems.length}`);
}
if (items.length !== 1600) {
  errors.push(`Expected 1600 total items, got ${items.length}`);
}

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const txSlugSet = new Set(txItems.map((x) => x.slug));

for (const item of items) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.trim().toLowerCase();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  const t = item.title.trim().toLowerCase();
  if (titles.has(t)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(t);

  if (item.type === "informational") {
    if (item.requiresImage !== false || item.uniqueVisualBrief !== null) {
      errors.push(`Informational item must not require image: ${item.slug}`);
    }
    if (item.minWords < 850) {
      errors.push(`Informational minWords < 850: ${item.slug}`);
    }
    if (!txSlugSet.has(item.targetTransactionalSlug)) {
      errors.push(`Invalid targetTransactionalSlug on ${item.slug}: ${item.targetTransactionalSlug}`);
    }
    if (/^best\b/i.test(item.title)) {
      errors.push(`Informational title must not start with 'Best': ${item.title}`);
    }
  } else if (item.type === "transactional") {
    if (item.requiresImage !== true || !item.uniqueVisualBrief) {
      errors.push(`Transactional item must require image & brief: ${item.slug}`);
    }
    if (item.minWords < 1100) {
      errors.push(`Transactional minWords < 1100: ${item.slug}`);
    }
  }
}

// Check normalized token signature collisions for primaryKeyword
const normSigs = new Map();
for (const item of items) {
  const sig = item.primaryKeyword
    .toLowerCase()
    .replace(/\b(a|an|the|for|of|and|with|in|on|to)\b/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .sort()
    .join("|");
  if (normSigs.has(sig)) {
    errors.push(`Cannibalization signature collision: "${item.primaryKeyword}" vs "${normSigs.get(sig)}"`);
  } else {
    normSigs.set(sig, item.primaryKeyword);
  }
}

if (errors.length > 0) {
  console.error(`VALIDATION FAILED (${errors.length} errors):`);
  errors.slice(0, 25).forEach((e) => console.error(" - " + e));
  process.exit(1);
}

const byCluster = {};
for (const item of items) {
  byCluster[item.cluster] = (byCluster[item.cluster] || 0) + 1;
}
console.log("VALIDATION PASSED: 0 errors, 0 cannibalization collisions.");
console.log("Counts by cluster:", JSON.stringify(byCluster));
