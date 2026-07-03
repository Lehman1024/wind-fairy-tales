/**
 * Browser storage helpers that keep UI preferences stable when localStorage is unavailable.
 *
 * @author Lehman+AI
 * @blog https://www.lehman.top
 * @since 2026/06/16 13:42
 */

function getSafeLocalStorage() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

export function readStorageItem(key: string) {
  const storage = getSafeLocalStorage();
  if (!storage) {
    return null;
  }

  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorageItem(key: string, value: string) {
  const storage = getSafeLocalStorage();
  if (!storage) {
    return false;
  }

  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
