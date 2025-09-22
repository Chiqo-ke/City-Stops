'use client';

import { useState, useEffect } from 'react';
import { BusStopForm } from '@/components/bus-stop-form';
import { Header } from '@/components/header';
import { useBusStopData } from '@/hooks/use-bus-stop-data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function Home() {
  const { queue, addStop, syncData, isSyncing } = useBusStopData();
  const [collectorId, setCollectorId] = useState<string | null>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');

  useEffect(() => {
    const storedCollectorId = localStorage.getItem('collectorId');
    const storedDeviceId = localStorage.getItem('deviceId');

    if (storedCollectorId) {
      setCollectorId(storedCollectorId);
    }

    if (storedDeviceId) {
      setDeviceId(storedDeviceId);
    } else {
      const newDeviceId = `device-${crypto.randomUUID()}`;
      localStorage.setItem('deviceId', newDeviceId);
      setDeviceId(newDeviceId);
    }
  }, []);

  const handleSaveName = () => {
    if (nameInput.trim()) {
      localStorage.setItem('collectorId', nameInput.trim());
      setCollectorId(nameInput.trim());
    }
  };

  if (!collectorId || !deviceId) {
    return (
      <Dialog open={!collectorId}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Welcome to City StopSync</DialogTitle>
            <DialogDescription>
              Please enter your name to start collecting data.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="col-span-3"
                placeholder="Your Name"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSaveName} disabled={!nameInput.trim()}>
              Save & Continue
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        collectorId={collectorId}
        queueCount={queue.length}
        onSync={syncData}
        isSyncing={isSyncing}
      />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <BusStopForm
          key={collectorId}
          collectorId={collectorId}
          deviceId={deviceId}
          onSave={addStop}
        />
      </main>
    </div>
  );
}
