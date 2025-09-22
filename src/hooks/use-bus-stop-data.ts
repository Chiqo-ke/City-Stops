'use client';

import { useState, useEffect, useCallback } from 'react';
import { StoredBusStopData } from '@/lib/types';
import { getQueue, addToQueue as persistToQueue, clearQueue as clearPersistedQueue } from '@/lib/offline';
import { useToast } from './use-toast';

export function useBusStopData() {
  const [queue, setQueue] = useState<StoredBusStopData[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Load initial data from localStorage on mount
    setQueue(getQueue());

    // Listen for storage changes to sync across tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'bus-stop-sync-queue') {
        setQueue(getQueue());
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const addStop = useCallback((data: Omit<StoredBusStopData, 'id' | 'timestamp'>) => {
    const newStop: StoredBusStopData = {
      ...data,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    persistToQueue(newStop);
    setQueue(getQueue());
  }, []);

  const syncData = async () => {
    if (!navigator.onLine) {
      toast({ title: "Offline", description: "You are offline. Please connect to the internet to sync.", variant: "destructive" });
      return;
    }
    if (queue.length === 0) {
      toast({ title: "No Data to Sync", description: "The offline queue is empty." });
      return;
    }

    setIsSyncing(true);
    toast({ title: "Syncing...", description: `Uploading ${queue.length} record(s).` });

    // In a real app, this would be a series of API calls.
    // We'll simulate it with a delay to provide feedback.
    try {
      // for (const record of queue) {
      //   await api.post('/bus-stops', record);
      // }
      await new Promise(resolve => setTimeout(resolve, 2000));

      clearPersistedQueue();
      setQueue([]);
      toast({ title: "Sync Complete!", description: "All records have been successfully uploaded.", });
    } catch (error) {
      toast({
        title: "Sync Failed",
        description: "Could not upload data. It remains in the queue.",
        variant: "destructive"
      });
    } finally {
      setIsSyncing(false);
    }
  };

  return { queue, addStop, syncData, isSyncing };
}
