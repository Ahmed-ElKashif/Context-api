interface CachedFolderResult {
  data: {
    currentFolder: any;
    breadcrumbs: any[];
    folders: any[];
    documents: any[];
    totalDocuments: number;
  };
  expiresAt: number;
}

const cache = new Map<string, CachedFolderResult>();
const FOLDER_CACHE_TTL_MS = 30_000; // 30 seconds

export const FolderCacheService = {
  get(key: string): CachedFolderResult['data'] | null {
    const entry = cache.get(key);
    if (!entry || Date.now() > entry.expiresAt) {
      cache.delete(key);
      return null;
    }
    return entry.data;
  },

  set(key: string, data: CachedFolderResult['data']): void {
    cache.set(key, { data, expiresAt: Date.now() + FOLDER_CACHE_TTL_MS });
  },

  invalidateUser(userId: string): void {
    for (const key of cache.keys()) {
      if (key.startsWith(`${userId}:`)) cache.delete(key);
    }
  }
};
