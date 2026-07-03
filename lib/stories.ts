/**
 * Story metadata and body loading helpers for the bilingual fairy-tale library.
 *
 * @author Lehman+AI
 * @blog https://www.lehman.top
 * @since 2026/06/21 09:03
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { getPictureBook, type PictureBook } from "./pictureBooks";

export type StorySource = "grimm" | "andersen" | "arabian";
export type TranslationStatus = "missing" | "complete";
export type LanguageMode = "en" | "zh";
export type StoryIntentTag = "short" | "bedtime" | "classic" | "adventure" | "gentle" | "princess";

type StorySourceUrls = {
  en?: string | null;
  zh?: string | null;
};

type StorySourceNames = {
  en?: string | null;
  zh?: string | null;
};

type IndexedStory = {
  id: string;
  slug: string;
  source: StorySource;
  sourceLabel: string;
  title: {
    en: string;
    zh: string | null;
  };
  translationStatus: TranslationStatus;
  stats: {
    wordCount: number;
    zhCharCount: number;
    paragraphCount: number;
  };
  tags: StoryIntentTag[];
  paths: {
    en: string;
    zh: string;
  };
  sourceUrls?: StorySourceUrls;
  sourceNames?: StorySourceNames;
};

type FairyTalesIndex = {
  stories: IndexedStory[];
};

export type StorySummary = {
  id: string;
  slug: string;
  source: StorySource;
  sourceLabel: string;
  title: {
    en: string;
    zh: string | null;
  };
  translationStatus: TranslationStatus;
  wordCount: number;
  zhCharCount: number;
  paragraphCount: number;
  tags: StoryIntentTag[];
};

export type StoryDetail = StorySummary & {
  body: {
    en: string[];
    zh: string[];
  };
  sourceUrls?: StorySourceUrls;
  sourceNames?: StorySourceNames;
  pictureBook: PictureBook | null;
  previous: StorySummary | null;
  next: StorySummary | null;
};

const rootDir = process.cwd();
const contentDir = path.join(rootDir, "content");
const dataPath = path.join(contentDir, "fairy-tales.json");
let cachedIndex: FairyTalesIndex | null = null;

function readIndex(): FairyTalesIndex {
  cachedIndex ??= JSON.parse(readFileSync(dataPath, "utf8")) as FairyTalesIndex;
  return cachedIndex;
}

function parseFrontmatter(markdown: string): { data: Record<string, string>; body: string } {
  markdown = markdown.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  if (!markdown.startsWith("---\n")) {
    return { data: {}, body: markdown.trim() };
  }

  const end = markdown.indexOf("\n---", 4);
  if (end === -1) {
    return { data: {}, body: markdown.trim() };
  }

  const data: Record<string, string> = {};
  const raw = markdown.slice(4, end).trim();
  const body = markdown.slice(end + 4).trim();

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

function splitParagraphs(text: string): string[] {
  return text
    .replace(/\r\n/g, "\n")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function readStoryBody(relativePath: string): string[] {
  const normalizedPath = relativePath.replace(/\\/g, "/");

  if (!normalizedPath.startsWith("content/")) {
    throw new Error(`Story path must stay inside content/: ${relativePath}`);
  }

  const raw = readFileSync(path.join(contentDir, normalizedPath.slice("content/".length)), "utf8");
  return splitParagraphs(parseFrontmatter(raw).body);
}

function toSummary(story: IndexedStory): StorySummary {
  return {
    id: story.id,
    slug: story.slug,
    source: story.source,
    sourceLabel: story.sourceLabel,
    title: story.title,
    translationStatus: story.translationStatus,
    wordCount: story.stats.wordCount,
    zhCharCount: story.stats.zhCharCount,
    paragraphCount: story.stats.paragraphCount,
    tags: story.tags
  };
}

export function getAllStories(): StorySummary[] {
  return readIndex().stories.map(toSummary);
}

export function getStats() {
  const stories = getAllStories();
  const translated = stories.filter((story) => story.translationStatus !== "missing").length;

  return {
    total: stories.length,
    translated,
    missing: stories.length - translated,
    grimm: stories.filter((story) => story.source === "grimm").length,
    andersen: stories.filter((story) => story.source === "andersen").length,
    arabian: stories.filter((story) => story.source === "arabian").length
  };
}

export function getStory(source: StorySource, slug: string): StoryDetail | null {
  const stories = readIndex().stories;
  const story = stories.find((item) => item.source === source && item.slug === slug);

  if (!story) {
    return null;
  }

  const summaries = stories.map(toSummary);
  const currentIndex = stories.findIndex((item) => item.id === story.id);
  const summary = summaries[currentIndex];

  return {
    ...summary,
    body: {
      en: readStoryBody(story.paths.en),
      zh: readStoryBody(story.paths.zh)
    },
    sourceUrls: story.sourceUrls,
    sourceNames: story.sourceNames,
    pictureBook: getPictureBook(story.source, story.slug),
    previous: currentIndex > 0 ? summaries[currentIndex - 1] : null,
    next: currentIndex < summaries.length - 1 ? summaries[currentIndex + 1] : null
  };
}

export function getStaticStoryParams() {
  return readIndex().stories.map((story) => ({
    source: story.source,
    slug: story.slug
  }));
}
