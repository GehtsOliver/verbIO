import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage } from '../types';

interface FavoritesState {
  favoriteTopics: Record<PracticeLanguage, string[]>;

  toggleFavorite: (lang: PracticeLanguage, topicType: string) => void;
  isFavorited: (lang: PracticeLanguage, topicType: string) => boolean;
  getFavorites: (lang: PracticeLanguage) => string[];
  resetLanguage: (lang: PracticeLanguage) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteTopics: { es: [], fr: [], de: [], en: [] },

      toggleFavorite: (lang, topicType) => {
        set((state) => {
          const current = state.favoriteTopics[lang] ?? [];
          const exists = current.includes(topicType);
          return {
            favoriteTopics: {
              ...state.favoriteTopics,
              [lang]: exists
                ? current.filter((t) => t !== topicType)
                : [...current, topicType],
            },
          };
        });
      },

      isFavorited: (lang, topicType) => {
        return (get().favoriteTopics[lang] ?? []).includes(topicType);
      },

      getFavorites: (lang) => {
        return get().favoriteTopics[lang] ?? [];
      },

      resetLanguage: (lang) =>
        set((state) => ({
          favoriteTopics: { ...state.favoriteTopics, [lang]: [] },
        })),
    }),
    {
      name: 'favorites-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
