import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage } from '../types';

type TopicKey = string;

interface SeenExercisesState {
  seen: Record<TopicKey, string[]>;

  markSeen: (lang: PracticeLanguage, topicType: string, itemIds: string[]) => void;
  getSeenIds: (lang: PracticeLanguage, topicType: string) => string[];
  filterUnseen: <T extends { id: string }>(lang: PracticeLanguage, topicType: string, items: T[]) => T[];
  isExhausted: (lang: PracticeLanguage, topicType: string, totalCount: number) => boolean;
  pickRandomSeen: <T extends { id: string }>(lang: PracticeLanguage, topicType: string, items: T[], count: number) => T[];
  resetTopic: (lang: PracticeLanguage, topicType: string) => void;
}

function key(lang: PracticeLanguage, topicType: string): TopicKey {
  return `${lang}:${topicType}`;
}

export const useSeenExercisesStore = create<SeenExercisesState>()(
  persist(
    (set, get) => ({
      seen: {},

      markSeen: (lang, topicType, itemIds) => {
        const k = key(lang, topicType);
        set((state) => {
          const existing = state.seen[k] ?? [];
          const merged = [...new Set([...existing, ...itemIds])];
          return { seen: { ...state.seen, [k]: merged } };
        });
      },

      getSeenIds: (lang, topicType) => {
        return get().seen[key(lang, topicType)] ?? [];
      },

      filterUnseen: (lang, topicType, items) => {
        const seenIds = get().seen[key(lang, topicType)] ?? [];
        if (seenIds.length === 0) return items;
        const seenSet = new Set(seenIds);
        return items.filter((item) => !seenSet.has(item.id));
      },

      isExhausted: (lang, topicType, totalCount) => {
        const seenIds = get().seen[key(lang, topicType)] ?? [];
        return seenIds.length >= totalCount;
      },

      pickRandomSeen: (lang, topicType, items, count) => {
        const seenIds = new Set(get().seen[key(lang, topicType)] ?? []);
        const seenItems = items.filter((item) => seenIds.has(item.id));
        const shuffled = [...seenItems];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled.slice(0, count);
      },

      resetTopic: (lang, topicType) => {
        const k = key(lang, topicType);
        set((state) => {
          const { [k]: _, ...rest } = state.seen;
          return { seen: rest };
        });
      },
    }),
    {
      name: 'seen-exercises-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
