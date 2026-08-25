export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type LandmarkRecord = {
  id: string;
  identified: boolean;
  name: string;
  localName: string;
  category: string;
  city: string;
  country: string;
  built: string;
  era: string;
  summary: string;
  story: string;
  architecture: string[];
  funFacts: string[];
  visitingTip: string;
  confidence: number;
  scannedAt: string;
  imageUri?: string;
  coordinates?: Coordinates;
  isDemo?: boolean;
};

export type Tab = 'discover' | 'collection';
export type Screen = 'main' | 'scan' | 'entry';
