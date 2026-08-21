/**
 * Validates generated fairy-tale metadata against source files and curated slug lists.
 *
 * @author Lehman+AI
 * @blog https://www.lehman.top
 * @since 2026/06/16 13:42
 */

import { access, readFile } from "node:fs/promises";
import path from "node:path";

const rootDir = process.cwd();
const contentDir = path.join(rootDir, "content");
const indexPath = path.join(contentDir, "stories.index.json");
const bundlePath = path.join(contentDir, "fairy-tales.json");
const homeCatalogPath = path.join(rootDir, "components", "HomeCatalog.tsx");
const buildScriptPath = path.join(rootDir, "scripts", "build-fairy-tales-json.mjs");

function parseFrontmatter(markdown) {
  markdown = markdown.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  if (!markdown.startsWith("---\n")) {
    return { data: {}, body: markdown.trim() };
  }

  const end = markdown.indexOf("\n---", 4);
  if (end === -1) {
    return { data: {}, body: markdown.trim() };
  }

  const raw = markdown.slice(4, end).trim();
  const body = markdown.slice(end + 4).trim();
  const data = {};

  for (const line of raw.split("\n")) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) {
      continue;
    }

    const rawValue = match[2].trim();
    try {
      data[match[1]] = JSON.parse(rawValue);
    } catch {
      data[match[1]] = rawValue.replace(/^"|"$/g, "");
    }
  }

  return { data, body };
}

function splitParagraphs(text) {
  return text
    .replace(/\r\n/g, "\n")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function zhCharCount(paragraphs) {
  return paragraphs.join("").replace(/\s/g, "").length;
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function addCount(counts, source) {
  counts[source] = (counts[source] ?? 0) + 1;
  counts.total += 1;
}

async function readContent(relativePath) {
  const filePath = path.join(rootDir, relativePath);
  const raw = await readFile(filePath, "utf8");
  const parsed = parseFrontmatter(raw);

  return {
    raw,
    data: parsed.data,
    paragraphs: splitParagraphs(parsed.body)
  };
}

async function readCuratedSlugList(filePath, constName) {
  const source = await readFile(filePath, "utf8");
  const pattern = new RegExp(`const\\s+${constName}\\s*=\\s*(?:new\\s+Set\\s*\\()?\\s*\\[([\\s\\S]*?)\\]\\s*\\)?;`);
  const match = source.match(pattern);

  if (!match) {
    throw new Error(`Unable to find ${constName} in ${path.relative(rootDir, filePath)}.`);
  }

  return Array.from(match[1].matchAll(/["']([^"']+)["']/g), (item) => item[1]);
}

async function main() {
  const index = JSON.parse(await readFile(indexPath, "utf8"));
  const bundle = JSON.parse(await readFile(bundlePath, "utf8"));
  const indexStories = index.stories ?? [];
  const bundledStories = bundle.stories ?? [];
  const bundleById = new Map(bundledStories.map((story) => [story.id, story]));
  const storySlugs = new Set(indexStories.map((story) => story.slug));
  const counts = { total: 0 };
  const errors = [];
  const ids = new Set();

  for (const story of indexStories) {
    addCount(counts, story.source);
  }

  if (bundle.sourceRepo) errors.push("content/fairy-tales.json must not contain top-level sourceRepo.");
  if (bundle.sourceBranch) errors.push("content/fairy-tales.json must not contain top-level sourceBranch.");
  if (bundle.schemaVersion !== 2) errors.push(`Expected schemaVersion 2, found ${bundle.schemaVersion}.`);
  if (counts.total !== index.expectedCounts?.total) {
    errors.push(`Expected ${index.expectedCounts?.total} stories, found ${counts.total}.`);
  }
  if (counts.andersen !== index.expectedCounts?.andersen) {
    errors.push(`Expected ${index.expectedCounts?.andersen} Andersen stories, found ${counts.andersen}.`);
  }
  if (counts.grimm !== index.expectedCounts?.grimm) {
    errors.push(`Expected ${index.expectedCounts?.grimm} bilingual Grimm stories, found ${counts.grimm}.`);
  }
  if (counts.arabian !== index.expectedCounts?.arabian) {
    errors.push(`Expected ${index.expectedCounts?.arabian} Arabian Nights stories, found ${counts.arabian}.`);
  }
  if (bundledStories.length !== indexStories.length) {
    errors.push("Bundle story count mismatch. Run npm run data:bundle.");
  }

  const curatedSlugLists = [
    {
      name: "Home recommendation",
      slugs: await readCuratedSlugList(homeCatalogPath, "recommendationSlugs")
    },
    {
      name: "Classic tag",
      slugs: await readCuratedSlugList(buildScriptPath, "classicSlugs")
    }
  ];

  for (const list of curatedSlugLists) {
    const seenSlugs = new Set();

    for (const slug of list.slugs) {
      if (seenSlugs.has(slug)) {
        errors.push(`${list.name} slug is duplicated: ${slug}.`);
      }
      seenSlugs.add(slug);

      if (!storySlugs.has(slug)) {
        errors.push(`${list.name} slug does not exist in content/stories.index.json: ${slug}.`);
      }
    }
  }

  for (const story of indexStories) {
    if (ids.has(story.id)) {
      errors.push(`Duplicate story id: ${story.id}`);
    }
    ids.add(story.id);

    if (!story.paths?.en || !story.paths?.zh) {
      errors.push(`Story paths are missing: ${story.id}`);
      continue;
    }

    const englishPath = path.join(rootDir, story.paths.en);
    const chinesePath = path.join(rootDir, story.paths.zh);

    if (!(await fileExists(englishPath))) {
      errors.push(`Missing English content file: ${story.id}`);
      continue;
    }

    if (!(await fileExists(chinesePath))) {
      errors.push(`Missing Chinese content file: ${story.id}`);
      continue;
    }

    const english = await readContent(story.paths.en);
    const chinese = await readContent(story.paths.zh);
    const englishText = english.paragraphs.join("\n\n");

    if (!english.paragraphs.length) errors.push(`English body is empty: ${story.id}`);
    if (!chinese.paragraphs.length) errors.push(`Chinese body is empty: ${story.id}`);
    if (!story.title?.en) errors.push(`Missing English title in index: ${story.id}`);
    if (!chinese.data.title) errors.push(`Missing Chinese title: ${story.id}`);
    if (chinese.data.status !== "complete") errors.push(`Chinese status must be complete: ${story.id}`);
    if (/draft/i.test(`${chinese.data.status} ${chinese.data.style ?? ""}`)) {
      errors.push(`Chinese translation still contains draft marker: ${story.id}`);
    }

    if (!story.paths.en.endsWith(".md")) errors.push(`English content must be Markdown: ${story.id}`);
    if (!story.paths.zh.endsWith(".md")) errors.push(`Chinese content must be Markdown: ${story.id}`);
    if (english.data.language !== "en") errors.push(`English language frontmatter must be en: ${story.id}`);
    if (chinese.data.language !== "zh") errors.push(`Chinese language frontmatter must be zh: ${story.id}`);
    if (english.data.status !== "complete") errors.push(`English status must be complete: ${story.id}`);

    if (story.source === "andersen") {
      if (story.slug.endsWith("_evening")) errors.push(`Andersen Evening chapter should be excluded: ${story.id}`);
      if (["danish_popular_legends", "the_pigs"].includes(story.slug)) {
        errors.push(`Andersen non-curated item should be excluded: ${story.id}`);
      }
      if (english.data.sourceName !== "H.C. Andersen Center / SDU") {
        errors.push(`Andersen English sourceName must be H.C. Andersen Center / SDU: ${story.id}`);
      }
      if (!story.sourceUrls?.en?.startsWith("https://andersen.sdu.dk/vaerk/hersholt/")) {
        errors.push(`Andersen English source URL missing or invalid: ${story.id}`);
      }
      if (story.sourceUrls?.en !== english.data.sourceUrl) {
        errors.push(`Andersen English source URL mismatch: ${story.id}`);
      }
      if (story.sourceUrls?.zh) {
        errors.push(`Andersen Chinese source URL must be empty for network-sourced text: ${story.id}`);
      }
      if (chinese.data.sourceUrl && chinese.data.sourceUrl !== "null") {
        errors.push(`Andersen Chinese frontmatter sourceUrl must be empty: ${story.id}`);
      }
      if (chinese.data.sourceName !== "来源于网络") {
        errors.push(`Andersen Chinese sourceName must be 来源于网络: ${story.id}`);
      }
    }

    if (story.source === "grimm") {
      if (english.data.sourceName !== "GrimmStories") errors.push(`Grimm English sourceName must be GrimmStories: ${story.id}`);
      if (!story.sourceUrls?.en?.startsWith("https://www.grimmstories.com/en/grimm_fairy-tales/")) {
        errors.push(`Grimm English source URL missing or invalid: ${story.id}`);
      }
      if (story.sourceUrls?.en !== english.data.sourceUrl) {
        errors.push(`Grimm English source URL mismatch: ${story.id}`);
      }
      if (!story.sourceUrls?.zh?.startsWith("https://www.grimmstories.com/zh/grimm_tonghua/")) {
        errors.push(`Grimm Chinese source URL missing or invalid: ${story.id}`);
      }
      if (chinese.data.sourceName !== "GrimmStories") {
        errors.push(`Grimm Chinese sourceName must be GrimmStories: ${story.id}`);
      }
      if (story.sourceUrls?.zh !== chinese.data.sourceUrl) {
        errors.push(`Grimm Chinese source URL mismatch: ${story.id}`);
      }
    }

    if (story.source === "arabian") {
      if (english.data.sourceName !== "Project Gutenberg") {
        errors.push(`Arabian Nights English sourceName must be Project Gutenberg: ${story.id}`);
      }
      if (!story.sourceUrls?.en?.startsWith("https://www.gutenberg.org/cache/epub/")) {
        errors.push(`Arabian Nights English source URL missing or invalid: ${story.id}`);
      }
      if (story.sourceUrls?.en !== english.data.sourceUrl) {
        errors.push(`Arabian Nights English source URL mismatch: ${story.id}`);
      }
      if (story.sourceUrls?.zh) {
        errors.push(`Arabian Nights Chinese source URL must be empty for network-sourced text: ${story.id}`);
      }
      if (chinese.data.sourceUrl && chinese.data.sourceUrl !== "null") {
        errors.push(`Arabian Nights Chinese frontmatter sourceUrl must be empty: ${story.id}`);
      }
      if (chinese.data.sourceName !== "来源于网络") {
        errors.push(`Arabian Nights Chinese sourceName must be 来源于网络: ${story.id}`);
      }
    }

    const bundled = bundleById.get(story.id);
    if (!bundled) {
      errors.push(`Story missing from content/fairy-tales.json: ${story.id}. Run npm run data:bundle.`);
      continue;
    }

    if (bundled.body) {
      errors.push(`Bundle must not include story body: ${story.id}. Run npm run data:bundle.`);
    }
    if (bundled.slug !== story.slug || bundled.source !== story.source) {
      errors.push(`Bundle identity mismatch: ${story.id}. Run npm run data:bundle.`);
    }
    if (bundled.paths?.en !== story.paths.en || bundled.paths?.zh !== story.paths.zh) {
      errors.push(`Bundle paths mismatch: ${story.id}. Run npm run data:bundle.`);
    }
    if (bundled.title?.en !== (english.data.title || story.title.en) || bundled.title?.zh !== (chinese.data.title || story.title.zh)) {
      errors.push(`Bundle title mismatch: ${story.id}. Run npm run data:bundle.`);
    }
    if (bundled.translationStatus !== "complete") {
      errors.push(`Bundle Chinese status must be complete: ${story.id}`);
    }
    if (bundled.stats?.wordCount !== wordCount(englishText)) {
      errors.push(`Bundle English word count is stale: ${story.id}. Run npm run data:bundle.`);
    }
    if (bundled.stats?.zhCharCount !== zhCharCount(chinese.paragraphs)) {
      errors.push(`Bundle Chinese character count is stale: ${story.id}. Run npm run data:bundle.`);
    }
    if (bundled.stats?.paragraphCount !== english.paragraphs.length) {
      errors.push(`Bundle paragraph count is stale: ${story.id}. Run npm run data:bundle.`);
    }
    if (!Array.isArray(bundled.tags)) {
      errors.push(`Bundle tags are missing: ${story.id}. Run npm run data:bundle.`);
    }
  }

  for (const bundled of bundledStories) {
    if (!ids.has(bundled.id)) {
      errors.push(`Extra story in content/fairy-tales.json: ${bundled.id}. Run npm run data:bundle.`);
    }
  }

  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
    return;
  }

  console.log(`Data check passed: JSON is an index and content files contain ${counts.total} complete bilingual stories.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
