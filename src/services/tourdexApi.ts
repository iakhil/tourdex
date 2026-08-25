import { demoEntry } from '../data/demo';
import { Coordinates, LandmarkRecord } from '../types';

const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');

export const isDemoMode = !API_URL;

type ScanInput = {
  imageBase64: string;
  imageUri?: string;
  coordinates?: Coordinates;
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function analyzeLandmark(input: ScanInput): Promise<LandmarkRecord> {
  if (!API_URL) {
    await wait(1800);
    return {
      ...demoEntry,
      id: `demo-${Date.now()}`,
      scannedAt: new Date().toISOString(),
      imageUri: input.imageUri,
      coordinates: input.coordinates,
    };
  }

  const response = await fetch(`${API_URL}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      imageBase64: input.imageBase64,
      coordinates: input.coordinates,
    }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || 'The landmark could not be analyzed.');
  }

  return {
    ...payload,
    id: `scan-${Date.now()}`,
    scannedAt: new Date().toISOString(),
    imageUri: input.imageUri,
    coordinates: input.coordinates,
  } as LandmarkRecord;
}
