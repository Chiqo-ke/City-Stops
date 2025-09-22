'use client';

import type { StoredBusStopData } from './types';

const QUEUE_KEY = 'bus-stop-sync-queue';

export function getQueue(): StoredBusStopData[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const storedQueue = window.localStorage.getItem(QUEUE_KEY);
    return storedQueue ? JSON.parse(storedQueue) : [];
  } catch (error) {
    console.error("Failed to parse offline queue:", error);
    return [];
  }
}

export function addToQueue(data: StoredBusStopData): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    const queue = getQueue();
    queue.push(data);
    window.localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  } catch (error) {
    console.error("Failed to add to offline queue:", error);
  }
}

export function clearQueue(): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.removeItem(QUEUE_KEY);
}
