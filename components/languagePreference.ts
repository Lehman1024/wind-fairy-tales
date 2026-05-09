import type { LanguageMode } from "../lib/stories";

const LANGUAGE_STORAGE_KEY = "wind-fairy-tales-language";

export function readPreferredLanguage(): LanguageMode | null {
  if (typeof window === "undefined") {
    return null;
  }

  const urlLanguage = new URLSearchParams(window.location.search).get("lang");
  if (urlLanguage === "zh" || urlLanguage === "en") {
    return urlLanguage;
  }

  const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (storedLanguage === "zh" || storedLanguage === "en") {
    return storedLanguage;
  }

  return null;
}

export function savePreferredLanguage(language: LanguageMode) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }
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
