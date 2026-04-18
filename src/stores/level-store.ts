import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CEFRLevel } from '../types';

interface PlacementScore {
  correct: number;
  total: number;
}

interface LevelState {
  currentLevel: CEFRLevel;
  selfAssessedLevel: CEFRLevel | null;
  placementTestCompleted: boolean;
  placementTestScore: Partial<Record<CEFRLevel, PlacementScore>>;
  setCurrentLevel: (level: CEFRLevel) => void;
  setSelfAssessedLevel: (level: CEFRLevel) => void;
  completePlacementTest: (
    results: Partial<Record<CEFRLevel, PlacementScore>>,
    determinedLevel: CEFRLevel
  ) => void;
}

export const useLevelStore = create<LevelState>()(
  persist(
    (set) => ({
      currentLevel: 'A1',
      selfAssessedLevel: null,
      placementTestCompleted: false,
      placementTestScore: {},

      setCurrentLevel: (level) => set({ currentLevel: level }),

      setSelfAssessedLevel: (level) => set({ selfAssessedLevel: level }),

      completePlacementTest: (results, determinedLevel) =>
        set({
          placementTestCompleted: true,
          placementTestScore: results,
          currentLevel: determinedLevel,
        }),
    }),
    {
      name: 'lingodrill-level',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
