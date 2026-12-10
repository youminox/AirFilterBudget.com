#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for AirFilterBudget.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `airfilterbudget-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * optimizes via `sharp` to strictly < 100 KB (<= 98 KB target), and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/airfilterbudget-images";
const TOKEN = "afb-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level framing across a sunlit American living room",
  "50mm shallow depth-of-field close-up on a sleek white HEPA air purifier next to a houseplant",
  "three-quarter wide angle showing a modern bedroom corner with a quiet bedside air purifier",
  "diagonal candid interior shot looking from a home office desk toward a floor-standing purifier",
  "low-angle shot highlighting the perforated air intake grille and clean floor placement",
  "eye-level side-profile of a clean cylindrical HEPA replacement filter cartridge beside its purifier",
  "40mm clean indoor kitchen-adjacent dining space with a compact air purifier on a credenza",
  "tight 85mm detail of a freshly unboxed pleated HEPA and dark activated carbon filter set",
];

const LIGHTINGS = [
  "soft diffused morning sunlight streaming through sheer linen curtains",
  "crisp neutral daytime window light with soft natural interior shadows",
  "warm late-afternoon golden hour sun across hardwood flooring",
  "bright overcast weekend daylight illuminating a calm minimalist room",
  "warm evening ambient table-lamp light in a cozy modern apartment",
  "clean Scandinavian-style bright natural light with soft matte surfaces",
];

const SETTINGS = [
  "contemporary US suburban living room with oak floors and neutral linen sofa",
  "quiet master bedroom with upholstered headboard and nightstand",
  "sunlit nursery corner with pale birch crib and woven rug",
  "pet-friendly family den with a cat tree and washable area rug",
  "modern home office with wooden desk, monitor, and indoor pothos plant",
  "clean finished basement studio with polished concrete and warm rug",
  "open-plan apartment dining and kitchen transition area",
  "bright mudroom or laundry hallway with tiled floor and storage bench",
];

const PALETTES = [
  "warm ivory, natural oak, sage green, and matte white",
  "cool slate gray, crisp white, eucalyptus green, and brushed aluminum",
  "sandstone beige, walnut wood, soft charcoal, and cream",
  "nordic birch, pale teal, warm white, and terracotta accent",
  "muted navy, warm linen, brushed brass, and matte white",
  "soft greige, forest green foliage, natural ash wood, and charcoal",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
  } catch {
    return {};
  }
}

function saveUsedPrompts(data) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function hashIndex(str, mod) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % mod;
}

function buildDistinctVisualSpec(item, usedMap) {
  const usedSignatures = new Set(Object.values(usedMap).map((v) => v.signature));
  let offset = 0;
  let spec = null;

  while (offset < 64) {
    const aIdx = hashIndex(`${item.slug}:a:${offset}`, CAMERA_ANGLES.length);
    const lIdx = hashIndex(`${item.slug}:l:${offset}`, LIGHTINGS.length);
    const sIdx = hashIndex(`${item.slug}:s:${offset}`, SETTINGS.length);
    const pIdx = hashIndex(`${item.slug}:p:${offset}`, PALETTES.length);
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 63) {
      spec = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
    offset++;
  }

  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const action =
    item.cluster === "replacement-filter-guides"
      ? "fresh pleated HEPA and activated carbon replacement filter displayed neatly beside a clean residential purifier"
      : "modern residential HEPA air purifier operating quietly in a lived-in home space";

  const prompt = `${spec.angle}, ${subject}, ${action}, set in a ${spec.setting}, ${spec.lighting}, color palette of ${spec.palette}. Strictly no text, no brand names, no watermarks.`;

  return {
    prompt,
    record: {
      slug: item.slug,
      subject,
      action,
      setting: spec.setting,
      lighting: spec.lighting,
      palette: spec.palette,
      angle: spec.angle,
      signature: spec.signature,
      createdAt: new Date().toISOString(),
    },
  };
}

async function compressToUnder100KB(inputBuffer, outPath) {
  const widths = [960, 840, 760, 680];
  const qualities = [74, 64, 54, 44, 36];

  for (const width of widths) {
    for (const quality of qualities) {
      const buf = await sharp(inputBuffer)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 6 })
        .toBuffer();

      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outPath, buf);
        const meta = await sharp(buf).metadata();
        return {
          bytes: buf.length,
          width: meta.width || width,
          height: meta.height || Math.round((width * 2) / 3),
        };
      }
    }
  }

  // Fallback ultra-compact pass
  const fallback = await sharp(inputBuffer)
    .resize({ width: 600, withoutEnlargement: true })
    .webp({ quality: 30, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, fallback);
  const meta = await sharp(fallback).metadata();
  return {
    bytes: fallback.length,
    width: meta.width || 600,
    height: meta.height || 400,
  };
}

export async function ensureTransactionalImage(item) {
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`FORBIDDEN: Attempted image generation for non-transactional item: ${item.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      return {
        image: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 960,
        height: meta.height || 640,
        cached: true,
      };
    }
  }

  const usedMap = loadUsedPrompts();
  const { prompt, record } = buildDistinctVisualSpec(item, usedMap);

  let data = {};
  let lastStatus = 0;
  for (let attempt = 0; attempt < 6; attempt++) {
    if (attempt > 0) {
      const waitMs = Math.min(45000, 2000 * Math.pow(2, attempt - 1));
      await new Promise((r) => setTimeout(r, waitMs));
    }
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-afb-token": TOKEN,
      },
      body: JSON.stringify({
        slug: item.slug,
        prompt,
        size: "landscape",
      }),
    });
    lastStatus = res.status;
    data = await res.json().catch(() => ({}));
    if (res.ok && data?.ok && data?.b64_json) {
      break;
    }
    if (res.status !== 429 && res.status < 500) {
      throw new Error(
        `Image API failed for ${item.slug} (status ${res.status}): ${data?.error || JSON.stringify(data)}`
      );
    }
  }

  if (!data?.ok || !data?.b64_json) {
    throw new Error(
      `Image API failed for ${item.slug} after retries (status ${lastStatus}): ${data?.error || JSON.stringify(data)}`
    );
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const compressed = await compressToUnder100KB(rawBuf, outPath);
  if (compressed.bytes >= MAX_BYTES) {
    throw new Error(`Image for ${item.slug} exceeded 100 KB after compression (${compressed.bytes} bytes)`);
  }

  usedMap[item.slug] = record;
  saveUsedPrompts(usedMap);

  return {
    image: `/images/articles/${item.slug}.webp`,
    bytes: compressed.bytes,
    width: compressed.width,
    height: compressed.height,
    cached: false,
  };
}

// CLI mode: node scripts/generate-image.mjs <slug>
if (import.meta.url === `file://${process.argv[1]}`) {
  const slug = process.argv[2];
  if (!slug) {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug>");
    process.exit(1);
  }
  const planPath = path.join(ROOT, "data", "seo-plan.json");
  if (!fs.existsSync(planPath)) {
    console.error("data/seo-plan.json not found");
    process.exit(1);
  }
  const lines = fs.readFileSync(planPath, "utf8").split("\n").filter(Boolean);
  let target = null;
  for (const line of lines) {
    const clean = line.trim().replace(/^\[/, "").replace(/\]$/, "").replace(/,$/, "");
    if (!clean) continue;
    try {
      const obj = JSON.parse(clean);
      if (obj.slug === slug) {
        target = obj;
        break;
      }
    } catch {
      // ignore
    }
  }
  if (!target) {
    console.error(`Slug not found in data/seo-plan.json: ${slug}`);
    process.exit(1);
  }
  ensureTransactionalImage(target)
    .then((r) => {
      console.log(JSON.stringify(r));
    })
    .catch((err) => {
      console.error(err.message);
      process.exit(1);
    });
}
