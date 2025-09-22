export type StoredBusStopData = {
  id: string;
  timestamp: number;
  name: string;
  aliases?: string;
  latitude: number;
  longitude: number;
  gpsAccuracy?: number;
  psvType: string;
  routes?: string;
  photoDataUri?: string;
  collectorId: string;
  deviceId: string;
};

export type Device = {
  id: string;
  name: string;
  collectorId: string;
  deviceId: string;
};
