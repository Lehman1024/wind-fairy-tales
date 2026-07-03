/**
 * Language preference helpers for URL, document, and browser storage synchronization.
 *
 * @author Lehman+AI
 * @blog https://www.lehman.top
 * @since 2026/06/16 13:42
 */

import type { LanguageMode } from "../lib/stories";
import { readStorageItem, writeStorageItem } from "./safeStorage";

const LANGUAGE_STORAGE_KEY = "wind-fairy-tales-language";

export function htmlLanguageCode(language: LanguageMode) {
  return language === "zh" ? "zh-CN" : "en-US";
}

export function syncDocumentLanguage(language: LanguageMode) {
  if (typeof document !== "undefined") {
    document.documentElement.lang = htmlLanguageCode(language);
  }
}

export function readPreferredLanguage(): LanguageMode | null {
  if (typeof window === "undefined") {
    return null;
  }

  const urlLanguage = new URLSearchParams(window.location.search).get("lang");
  if (urlLanguage === "zh" || urlLanguage === "en") {
    return urlLanguage;
  }

  const storedLanguage = readStorageItem(LANGUAGE_STORAGE_KEY);
  if (storedLanguage === "zh" || storedLanguage === "en") {
    return storedLanguage;
  }

  return null;
}

export function savePreferredLanguage(language: LanguageMode) {
  writeStorageItem(LANGUAGE_STORAGE_KEY, language);
}

export function localizedHref(path: string, language: LanguageMode, params: Record<string, string | null | undefined> = {}) {
  const searchParams = new URLSearchParams();
  searchParams.set("lang", language);

  for (const [key, value] of Object.entries(params)) {
    if (value) {
      searchParams.set(key, value);
    }
  }

  return `${path}?${searchParams.toString()}`;
}
