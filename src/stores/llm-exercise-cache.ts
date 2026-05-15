import { create } from 'zustand';
import { LLMExerciseItem } from '../types';
import { PracticeLanguage } from '../types';
import { generateLLMExercises } from '../engine/llm-exercise-generator';

interface CacheEntry {
  items: LLMExerciseItem[];
  loading: boolean;
  lastFetched: number;
}

function cacheKey(lang: PracticeLanguage, topicType: string): string {
  return `${lang}:${topicType}`;
}

interface LLMExerciseCacheState {
  cache: Record<string, CacheEntry>;
  getItems: (lang: PracticeLanguage, topicType: string) => LLMExerciseItem[];
  isLoading: (lang: PracticeLanguage, topicType: string) => boolean;
  fetchBatch: (lang: PracticeLanguage, topicType: string, existingSentences?: string[]) => void;
  consumeItems: (lang: PracticeLanguage, topicType: string, count: number) => LLMExerciseItem[];
}

const BATCH_SIZE = 9;
const CACHE_TTL = 30 * 60 * 1000; // 30 min

export const useLLMExerciseCache = create<LLMExerciseCacheState>((set, get) => ({
  cache: {},

  getItems: (lang, topicType) => {
    const entry = get().cache[cacheKey(lang, topicType)];
    return entry?.items ?? [];
  },

  isLoading: (lang, topicType) => {
    const entry = get().cache[cacheKey(lang, topicType)];
    return entry?.loading ?? false;
  },

  fetchBatch: (lang, topicType, existingSentences = []) => {
    const key = cacheKey(lang, topicType);
    const entry = get().cache[key];

    if (entry?.loading) return;
    if (entry && entry.items.length >= BATCH_SIZE && Date.now() - entry.lastFetched < CACHE_TTL) return;

    set((state) => ({
      cache: {
        ...state.cache,
        [key]: { items: entry?.items ?? [], loading: true, lastFetched: entry?.lastFetched ?? 0 },
      },
    }));

    generateLLMExercises(topicType, lang, BATCH_SIZE, existingSentences)
      .then((items) => {
        set((state) => {
          const existing = state.cache[key]?.items ?? [];
          return {
            cache: {
              ...state.cache,
              [key]: { items: [...existing, ...items], loading: false, lastFetched: Date.now() },
            },
          };
        });
      })
      .catch(() => {
        set((state) => ({
          cache: {
            ...state.cache,
            [key]: { items: state.cache[key]?.items ?? [], loading: false, lastFetched: Date.now() },
          },
        }));
      });
  },

  consumeItems: (lang, topicType, count) => {
    const key = cacheKey(lang, topicType);
    const entry = get().cache[key];
    if (!entry || entry.items.length === 0) return [];

    const taken = entry.items.slice(0, count);
    set((state) => ({
      cache: {
        ...state.cache,
        [key]: { ...entry, items: entry.items.slice(count) },
      },
    }));

    return taken;
  },
}));
