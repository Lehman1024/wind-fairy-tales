import type { LanguageMode, StoryDetail, StorySource } from "../lib/stories";

const HISTORY_STORAGE_KEY = "wind-fairy-tales-reading-history";
const BOOKMARK_STORAGE_KEY = "wind-fairy-tales-bookmarks";

export type ReadingHistoryItem = {
  id: string;
  source: StorySource;
  slug: string;
  title: {
    en: string;
    zh: string | null;
  };
  language: LanguageMode;
  progress: number;
  updatedAt: number;
};

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readReadingHistory(): ReadingHistoryItem[] {
  if (!canUseStorage()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const items = JSON.parse(raw) as ReadingHistoryItem[];
    return Array.isArray(items) ? items.filter((item) => item.id && item.slug) : [];
  } catch {
    return [];
  }
}

export function saveReadingProgress(story: StoryDetail, language: LanguageMode, progress: number) {
  if (!canUseStorage()) {
    return;
  }

  const nextItem: ReadingHistoryItem = {
    id: story.id,
    source: story.source,
    slug: story.slug,
    title: story.title,
    language,
    progress: Math.max(0, Math.min(100, Math.round(progress))),
    updatedAt: Date.now()
  };
  const remainingItems = readReadingHistory().filter((item) => item.id !== story.id);

  window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify([nextItem, ...remainingItems].slice(0, 8)));
}

export function readBookmarkedStoryIds(): string[] {
  if (!canUseStorage()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(BOOKMARK_STORAGE_KEY);
    const ids = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(ids) ? ids.filter(Boolean) : [];
  } catch {
    return [];
  }
}

export function isStoryBookmarked(storyId: string) {
  return readBookmarkedStoryIds().includes(storyId);
}

export function toggleStoryBookmark(storyId: string) {
  if (!canUseStorage()) {
    return false;
  }

  const ids = readBookmarkedStoryIds();
  const nextIds = ids.includes(storyId) ? ids.filter((id) => id !== storyId) : [storyId, ...ids];
  window.localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(nextIds));

  return nextIds.includes(storyId);
}
