import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage } from '../types';

export type SessionType = 'drill' | 'lesson' | 'sprint' | 'review' | 'diagnostic' | 'vocab_review';

export interface SessionRecord {
  id: string;
  lang: PracticeLanguage;
  type: SessionType;
  completedAt: string;
  totalExercises: number;
  correctAnswers: number;
  accuracy: number;
  label?: string;
}

interface SessionHistoryState {
  sessions: SessionRecord[];
  recordSession: (session: Omit<SessionRecord, 'id' | 'completedAt'>) => void;
  getRecentSessions: (lang: PracticeLanguage, days?: number) => SessionRecord[];
  getWeeklyAccuracy: (lang: PracticeLanguage, weeks?: number) => { weekLabel: string; accuracy: number; count: number }[];
}

const MAX_SESSIONS = 500;

export const useSessionHistoryStore = create<SessionHistoryState>()(
  persist(
    (set, get) => ({
      sessions: [],

      recordSession: (session) => {
        const record: SessionRecord = {
          ...session,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          completedAt: new Date().toISOString(),
        };
        set((state) => ({
          sessions: [...state.sessions.slice(-MAX_SESSIONS + 1), record],
        }));
      },

      getRecentSessions: (lang, days = 30) => {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        const cutoffISO = cutoff.toISOString();
        return get()
          .sessions.filter((s) => s.lang === lang && s.completedAt >= cutoffISO)
          .sort((a, b) => b.completedAt.localeCompare(a.completedAt));
      },

      getWeeklyAccuracy: (lang, weeks = 8) => {
        const now = new Date();
        const result: { weekLabel: string; accuracy: number; count: number }[] = [];

        for (let w = weeks - 1; w >= 0; w--) {
          const weekStart = new Date(now);
          weekStart.setDate(now.getDate() - (w + 1) * 7);
          const weekEnd = new Date(now);
          weekEnd.setDate(now.getDate() - w * 7);

          const weekSessions = get().sessions.filter(
            (s) =>
              s.lang === lang &&
              s.completedAt >= weekStart.toISOString() &&
              s.completedAt < weekEnd.toISOString()
          );

          const totalCorrect = weekSessions.reduce((sum, s) => sum + s.correctAnswers, 0);
          const totalExercises = weekSessions.reduce((sum, s) => sum + s.totalExercises, 0);

          const dayMonth = weekEnd.getDate() + '.' + (weekEnd.getMonth() + 1);

          result.push({
            weekLabel: dayMonth,
            accuracy: totalExercises > 0 ? Math.round((totalCorrect / totalExercises) * 100) : 0,
            count: weekSessions.length,
          });
        }

        return result;
      },
    }),
    {
      name: 'lingodrill-session-history',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
