/* eslint-disable @typescript-eslint/no-explicit-any */
// cacheUtils.ts

// Type for cache options
interface CacheOptions {
  expiresIn?: number; // Time in milliseconds
  version?: string; // For cache versioning
}

// Type for cached item structure
interface CachedItem<T> {
  data: T;
  timestamp: number;
  version?: string;
}

/**
 * Sets data in localStorage with optional expiration
 */
export function setCache<T>(key: string, data: T, options: CacheOptions = {}) {
  try {
    const { expiresIn, version } = options;
    const item: CachedItem<T> = {
      data,
      timestamp: Date.now(),
      version,
    };

    localStorage.setItem(key, JSON.stringify(item));
    return true;
  } catch (error) {
    console.error("Error setting cache:", error);
    return false;
  }
}

/**
 * Gets data from localStorage with expiration check
 */
export function getCache<T>(key: string, options: CacheOptions = {}): T | null {
  try {
    const cached = localStorage.getItem(key);
    if (!cached) return null;

    const item: CachedItem<T> = JSON.parse(cached);
    const { expiresIn, version } = options;

    // Check version if provided
    if (version && item.version !== version) {
      localStorage.removeItem(key);
      return null;
    }

    // Check expiration if provided
    if (expiresIn) {
      const now = Date.now();
      const expirationTime = item.timestamp + expiresIn;

      if (now > expirationTime) {
        localStorage.removeItem(key);
        return null;
      }
    }

    return item.data;
  } catch (error) {
    console.error("Error getting cache:", error);
    return null;
  }
}

/**
 * Caches list data with pagination support
 */
export function setListCache<T>(
  key: string,
  data: any,
  page: number = 1,
  options: CacheOptions = {}
) {
  try {
    const existingData = getListCache<T>(key) || {};

    const newData = { ...existingData, [data.id]: data };

    setCache(key, newData, options);
    return true;
  } catch (error) {
    console.error("Error setting list cache:", error);
    return false;
  }
}

/**
 * Gets cached list data
 */
export function getListCache<T>(
  key: string,
  options: CacheOptions = {}
): T | null {
  return getCache<T>(key, options);
}

export function getCachedToken<T>(
  key: string,
  id: string,
  options: CacheOptions = {}
): T | null {
  try {
    const existingData: any = getListCache<T>(key) || {};

    return existingData[id];
  } catch (error) {
    return null;
  }
}

/**
 * Clears cache for a specific key
 */
export function clearCache(key: string): void {
  localStorage.removeItem(key);
}

/**
 * Clears all cached data
 */
export function clearAllCache(): void {
  localStorage.clear();
}
