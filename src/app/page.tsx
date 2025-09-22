'use client';

import { useState } from 'react';
import { BusStopForm } from '@/components/bus-stop-form';
import { Header } from '@/components/header';
import { useBusStopData } from '@/hooks/use-bus-stop-data';
import type { Device } from '@/lib/types';

const DEVICES: Device[] = [
  { id: '1', name: 'Device 1 (Kolekta)', collectorId: 'collector-001', deviceId: 'device-k-01' },
  { id: '2', name: 'Device 2 (Kolekta)', collectorId: 'collector-002', deviceId: 'device-k-02' },
  { id: '3', name: 'Device 3 (Safari)', collectorId: 'collector-003', deviceId: 'device-s-03' },
  { id: '4', name: 'Device 4 (Safari)', collectorId: 'collector-004', deviceId: 'device-s-04' },
  { id: '5', name: 'Device 5 (Jenga)', collectorId: 'collector-005', deviceId: 'device-j-05' },
  { id: '6', name: 'Device 6 (Jenga)', collectorId: 'collector-006', deviceId: 'device-j-06' },
];

export default function Home() {
  const [selectedDeviceId, setSelectedDeviceId] = useState(DEVICES[0].id);
  const { queue, addStop, syncData, isSyncing } = useBusStopData();
  
  const selectedDevice = DEVICES.find(d => d.id === selectedDeviceId) || DEVICES[0];

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        devices={DEVICES}
        selectedDeviceId={selectedDeviceId}
        onDeviceChange={setSelectedDeviceId}
        queueCount={queue.length}
        onSync={syncData}
        isSyncing={isSyncing}
      />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <BusStopForm
          key={selectedDevice.id} // Rerender form on device change
          collectorId={selectedDevice.collectorId}
          deviceId={selectedDevice.deviceId}
          onSave={addStop}
        />
      </main>
    </div>
  );
}
