import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme, typography } from '../../src/theme';
import { useSettingsStore } from '../../src/stores/settings-store';
import { PracticeLanguage, UILanguage } from '../../src/types';
import { Loro } from '../../src/components/mascot/Lingo';
import { ProgressDots } from '../../src/components/onboarding/ProgressDots';

const LANGUAGES: { id: PracticeLanguage; flag: string; label: string }[] = [
  { id: 'es', flag: '🇪🇸', label: 'Español' },
  { id: 'fr', flag: '🇫🇷', label: 'Français' },
  { id: 'de', flag: '🇩🇪', label: 'Deutsch' },
  { id: 'en', flag: '🇬🇧', label: 'English' },
];

const SCREEN_TEXTS: Record<UILanguage, { welcome: string; subtitle: string }> = {
  en: { welcome: 'Welcome to Loro Grammar!', subtitle: 'Which language do you want to learn?' },
  es: { welcome: '¡Bienvenido a Loro Grammar!', subtitle: '¿Qué idioma quieres aprender?' },
  fr: { welcome: 'Bienvenue sur Loro Grammar !', subtitle: 'Quelle langue voulez-vous apprendre ?' },
  de: { welcome: 'Willkommen bei Loro Grammar!', subtitle: 'Welche Sprache möchtest du lernen?' },
};

export default function LanguageScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const uiLang = useSettingsStore((s) => s.uiLanguage);
  const setPracticeLanguage = useSettingsStore((s) => s.setPracticeLanguage);
  const setOnboardingStep = useSettingsStore((s) => s.setOnboardingStep);
  const texts = SCREEN_TEXTS[uiLang];

  const handleSelect = (lang: PracticeLanguage) => {
    setPracticeLanguage(lang);
    setOnboardingStep('self-assessment');
    router.push('/onboarding/experience');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ProgressDots total={4} current={0} />

      <View style={styles.header}>
        <Loro size={80} emotion="waving" />
        <Text style={[typography.h1, { color: colors.text, marginTop: 16 }]}>
          {texts.welcome}
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 8, textAlign: 'center' }]}>
          {texts.subtitle}
        </Text>
      </View>

      <View style={styles.languageList}>
        {LANGUAGES.map((lang) => (
          <TouchableOpacity
            key={lang.id}
            style={[
              styles.languageCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
            onPress={() => handleSelect(lang.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.flag}>{lang.flag}</Text>
            <Text style={[typography.h3, { color: colors.text }]}>{lang.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  languageList: {
    gap: 12,
  },
  languageCard: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  flag: {
    fontSize: 40,
    marginBottom: 8,
  },
});
