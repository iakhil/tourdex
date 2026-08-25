import AsyncStorage from '@react-native-async-storage/async-storage';
import { LandmarkRecord } from '../types';

const KEY = '@tourdex/collection/v1';

export async function loadCollection(): Promise<LandmarkRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveCollection(entries: LandmarkRecord[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(entries));
}
