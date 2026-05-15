import AsyncStorage from '@react-native-async-storage/async-storage';
import esDict from './es';
import frDict from './fr';
import deDict from './de';
import enDict from './en';

type LangCode = 'en' | 'es' | 'fr' | 'de';
type DictEntry = Partial<Record<string, string>>;

const dicts: Record<LangCode, Record<string, DictEntry>> = { es: esDict, fr: frDict, de: deDict, en: enDict };

export function lookupDictionary(
  word: string,
  practiceLanguage: string,
  uiLanguage: string,
): string | null {
  const dict = dicts[practiceLanguage as LangCode];
  if (!dict) return null;
  const entry = dict[word.toLowerCase()];
  if (!entry) return null;
  if (practiceLanguage === uiLanguage) return entry.def ?? null;
  return entry[uiLanguage] ?? null;
}

export async function preloadDictionary(_lang: string): Promise<void> {}

const CACHE_KEY = 'lingodrill-word-cache';
let persistentCache: Record<string, string> = {};
let cacheLoaded = false;

export async function loadPersistentCache(): Promise<void> {
  if (cacheLoaded) return;
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (raw) persistentCache = JSON.parse(raw);
  } catch {}
  cacheLoaded = true;
}

export function getCachedWord(word: string, practiceLanguage: string, uiLanguage: string): string | null {
  const key = `${word.toLowerCase()}|${practiceLanguage}|${uiLanguage}`;
  return persistentCache[key] ?? null;
}

export async function setCachedWord(word: string, practiceLanguage: string, uiLanguage: string, translation: string): Promise<void> {
  const key = `${word.toLowerCase()}|${practiceLanguage}|${uiLanguage}`;
  persistentCache[key] = translation;
  if (Object.keys(persistentCache).length > 2000) {
    const keys = Object.keys(persistentCache);
    for (let i = 0; i < 200; i++) delete persistentCache[keys[i]];
  }
  try {
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(persistentCache));
  } catch {}
}
