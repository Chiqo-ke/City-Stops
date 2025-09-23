'use client';

import { useState, useEffect } from 'react';

interface StorageData {
  [key: string]: any;
}

export function useOfflineStorage(key: string, initialValue: any = null) {
  const [storedValue, setStoredValue] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
    } finally {
      setIsLoading(false);
    }
  }, [key]);

  const setValue = (value: any) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  const removeValue = () => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue, removeValue, isLoading] as const;
}

// Hook for managing offline data cache
export function useOfflineCache() {
  const [cache, setCache] = useOfflineStorage('citystop_cache', {});

  const getCachedData = (key: string) => {
    return cache[key] || null;
  };

  const setCachedData = (key: string, data: any, ttl: number = 3600000) => { // 1 hour default TTL
    const cacheEntry = {
      data,
      timestamp: Date.now(),
      ttl
    };
    
    const newCache = {
      ...cache,
      [key]: cacheEntry
    };
    
    setCache(newCache);
  };

  const isCacheValid = (key: string) => {
    const entry = cache[key];
    if (!entry) return false;
    
    const now = Date.now();
    return (now - entry.timestamp) < entry.ttl;
  };

  const clearExpiredCache = () => {
    const now = Date.now();
    const validCache: StorageData = {};
    
    Object.keys(cache).forEach(key => {
      const entry = cache[key];
      if (entry && (now - entry.timestamp) < entry.ttl) {
        validCache[key] = entry;
      }
    });
    
    setCache(validCache);
  };

  return {
    getCachedData,
    setCachedData,
    isCacheValid,
    clearExpiredCache
  };
}
