import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform, NativeModules } from 'react-native';
import { UILanguage, PracticeLanguage, CEFRLevel } from '../types';
import i18n from '../i18n';

export type SpecialFilter = 'recommended' | 'favorites' | null;

type OnboardingStep = 'language' | 'self-assessment' | 'placement-test' | 'result' | 'done';

function getDeviceLanguage(): UILanguage {
  let locale = 'en';
  try {
    if (Platform.OS === 'web') {
      locale = navigator.language || 'en';
    } else if (Platform.OS === 'ios') {
      locale = NativeModules.SettingsManager?.settings?.AppleLocale
        || NativeModules.SettingsManager?.settings?.AppleLanguages?.[0]
        || 'en';
    } else {
      locale = NativeModules.I18nManager?.localeIdentifier || 'en';
    }
  } catch {
    locale = 'en';
  }
  const lang = locale.split(/[-_]/)[0].toLowerCase();
  if (lang === 'es' || lang === 'fr' || lang === 'de') return lang;
  return 'en';
}

type ExerciseCount = 10 | 20;
type VerbExerciseCount = 10 | 20 | 30;

type AccentMode = 'strict' | 'loose';

interface SettingsState {
  onboarded: boolean;
  onboardingStep: OnboardingStep;
  uiLanguage: UILanguage;
  practiceLanguage: PracticeLanguage;
  exerciseCount: ExerciseCount;
  verbExerciseCount: VerbExerciseCount;
  soundEnabled: boolean;
  accentMode: AccentMode;
  cefrFilter: CEFRLevel | null;
  specialFilter: SpecialFilter;
  pronounFilter: Record<PracticeLanguage, string[]>;
  setOnboarded: (value: boolean) => void;
  setOnboardingStep: (step: OnboardingStep) => void;
  setUILanguage: (lang: UILanguage) => void;
  setPracticeLanguage: (lang: PracticeLanguage) => void;
  setExerciseCount: (count: ExerciseCount) => void;
  setVerbExerciseCount: (count: VerbExerciseCount) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setAccentMode: (mode: AccentMode) => void;
  setCefrFilter: (level: CEFRLevel | null) => void;
  setSpecialFilter: (filter: SpecialFilter) => void;
  setPronounFilter: (lang: PracticeLanguage, pronouns: string[]) => void;
}

const detectedLang = getDeviceLanguage();

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      onboarded: false,
      onboardingStep: 'language',
      uiLanguage: detectedLang,
      practiceLanguage: 'es',
      exerciseCount: 10,
      verbExerciseCount: 20,
      soundEnabled: true,
      accentMode: 'loose',
      cefrFilter: null,
      specialFilter: null,
      pronounFilter: { es: [], fr: [], de: [], en: [] },
      setOnboarded: (value) => set({ onboarded: value }),
      setOnboardingStep: (step) => set({ onboardingStep: step }),
      setUILanguage: (lang) => {
        i18n.changeLanguage(lang);
        set({ uiLanguage: lang });
      },
      setPracticeLanguage: (lang) => set({ practiceLanguage: lang }),
      setExerciseCount: (count) => set({ exerciseCount: count }),
      setVerbExerciseCount: (count) => set({ verbExerciseCount: count }),
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      setAccentMode: (mode) => set({ accentMode: mode }),
      setCefrFilter: (level) => set({ cefrFilter: level }),
      setSpecialFilter: (filter) => set({ specialFilter: filter }),
      setPronounFilter: (lang, pronouns) =>
        set((state) => ({
          pronounFilter: { ...state.pronounFilter, [lang]: pronouns },
        })),
    }),
    {
      name: 'lingodrill-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
