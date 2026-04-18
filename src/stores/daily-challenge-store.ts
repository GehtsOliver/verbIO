import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

interface DailyChallengeState {
  lastCompletedDate: string;
  isCompletedToday: () => boolean;
  markCompleted: () => void;
}

export const useDailyChallengeStore = create<DailyChallengeState>()(
  persist(
    (set, get) => ({
      lastCompletedDate: '',

      isCompletedToday: () => {
        return get().lastCompletedDate === todayStr();
      },

      markCompleted: () => {
        set({ lastCompletedDate: todayStr() });
      },
    }),
    {
      name: 'lingodrill-daily-challenge',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
