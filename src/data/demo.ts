import { LandmarkRecord } from '../types';

export const demoEntry: LandmarkRecord = {
  id: 'demo-humayun-tomb',
  identified: true,
  name: "Humayun's Tomb",
  localName: 'हुमायूँ का मकबरा',
  category: 'Mughal mausoleum',
  city: 'New Delhi',
  country: 'India',
  built: '1565–1572',
  era: 'Mughal era',
  summary:
    "India's first grand garden-tomb, this red-sandstone landmark helped shape the architectural language later perfected at the Taj Mahal.",
  story:
    "Empress Bega Begum commissioned the tomb for her husband, Emperor Humayun. Persian architect Mirak Mirza Ghiyas placed the monumental mausoleum at the heart of a charbagh—a four-part garden evoking paradise. Its double dome, geometric precision, and dramatic use of red sandstone with white marble became a blueprint for later Mughal monuments.",
  architecture: ['Double dome', 'Charbagh garden', 'Pietra dura', 'Eight-sided plan'],
  funFacts: [
    'More than 150 members of the Mughal royal family are buried in the complex.',
    'The monument predates the Taj Mahal by roughly six decades.',
    'Its main platform rises about seven metres above the garden paths.',
  ],
  visitingTip: 'Come just after opening for soft light on the western façade and quieter garden paths.',
  confidence: 0.96,
  scannedAt: new Date().toISOString(),
  isDemo: true,
};

export const featuredPlaces = [
  { name: 'Stepwell', city: 'Abhaneri', color: '#E9B967', number: '018' },
  { name: 'Gateway', city: 'Mumbai', color: '#8C7BEA', number: '042' },
  { name: 'Temple', city: 'Madurai', color: '#FF8069', number: '103' },
];
