/**
 * Reading progress and bookmark persistence helpers for story detail pages.
 *
 * @author Lehman+AI
 * @blog https://www.lehman.top
 * @since 2026/06/16 13:42
 */

import type { LanguageMode, StoryDetail, StorySource } from "../lib/stories";
import { readStorageItem, writeStorageItem } from "./safeStorage";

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

export function readReadingHistory(): ReadingHistoryItem[] {
  try {
    const raw = readStorageItem(HISTORY_STORAGE_KEY);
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

  writeStorageItem(HISTORY_STORAGE_KEY, JSON.stringify([nextItem, ...remainingItems].slice(0, 8)));
}

export function readBookmarkedStoryIds(): string[] {
  try {
    const raw = readStorageItem(BOOKMARK_STORAGE_KEY);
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
  const ids = readBookmarkedStoryIds();
  const nextIds = ids.includes(storyId) ? ids.filter((id) => id !== storyId) : [storyId, ...ids];
  const didSave = writeStorageItem(BOOKMARK_STORAGE_KEY, JSON.stringify(nextIds));

  return didSave ? nextIds.includes(storyId) : ids.includes(storyId);
}
