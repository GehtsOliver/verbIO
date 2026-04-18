import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme, typography } from '../../src/theme';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { Ionicons } from '@expo/vector-icons';
import { UILanguage } from '../../src/types';
import { ProgressDots } from '../../src/components/onboarding/ProgressDots';

const SCREEN_TEXTS: Record<UILanguage, {
  title: string;
  subtitle: string;
  yes: string;
  yesDesc: string;
  no: string;
  noDesc: string;
}> = {
  en: {
    title: 'Do you have any experience?',
    subtitle: 'Have you studied this language before?',
    yes: 'Yes, I have some experience',
    yesDesc: 'We\'ll find the right level for you with a short test.',
    no: 'No, I\'m starting from scratch',
    noDesc: 'We\'ll start you at the beginner level.',
  },
  es: {
    title: '¿Tienes experiencia previa?',
    subtitle: '¿Has estudiado este idioma antes?',
    yes: 'Sí, tengo algo de experiencia',
    yesDesc: 'Encontraremos tu nivel con un test corto.',
    no: 'No, empiezo desde cero',
    noDesc: 'Empezaremos en el nivel principiante.',
  },
  fr: {
    title: 'Avez-vous de l\'expérience ?',
    subtitle: 'Avez-vous déjà étudié cette langue ?',
    yes: 'Oui, j\'ai de l\'expérience',
    yesDesc: 'Nous trouverons votre niveau avec un test court.',
    no: 'Non, je commence de zéro',
    noDesc: 'Nous commencerons au niveau débutant.',
  },
  de: {
    title: 'Hast du Vorkenntnisse?',
    subtitle: 'Hast du diese Sprache schon einmal gelernt?',
    yes: 'Ja, ich habe Vorkenntnisse',
    yesDesc: 'Wir finden dein Niveau mit einem kurzen Test.',
    no: 'Nein, ich fange bei null an',
    noDesc: 'Wir starten auf dem Anfänger-Niveau.',
  },
};

export default function ExperienceScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const uiLang = useSettingsStore((s) => s.uiLanguage);
  const setOnboardingStep = useSettingsStore((s) => s.setOnboardingStep);
  const setOnboarded = useSettingsStore((s) => s.setOnboarded);
  const { setCurrentLevel, setSelfAssessedLevel, completePlacementTest } = useLevelStore();
  const texts = SCREEN_TEXTS[uiLang];

  const handleHasExperience = () => {
    setOnboardingStep('self-assessment');
    router.push('/onboarding/self-assessment');
  };

  const handleNoExperience = () => {
    setSelfAssessedLevel('A1');
    setCurrentLevel('A1');
    completePlacementTest(
      { A1: { correct: 0, total: 0 }, A2: { correct: 0, total: 0 }, B1: { correct: 0, total: 0 }, B2: { correct: 0, total: 0 }, C1: { correct: 0, total: 0 }, C2: { correct: 0, total: 0 } },
      'A1'
    );
    setOnboardingStep('done');
    setOnboarded(true);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ProgressDots total={4} current={1} />

      <View style={styles.header}>
        <Ionicons name="school" size={48} color={colors.primary} />
        <Text style={[typography.h2, { color: colors.text, marginTop: 16, textAlign: 'center' }]}>
          {texts.title}
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 8, textAlign: 'center' }]}>
          {texts.subtitle}
        </Text>
      </View>

      <View style={styles.options}>
        <TouchableOpacity
          style={[styles.optionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={handleHasExperience}
          activeOpacity={0.7}
        >
          <View style={[styles.iconCircle, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="checkmark-circle" size={28} color={colors.primary} />
          </View>
          <View style={styles.optionText}>
            <Text style={[typography.bodyBold, { color: colors.text }]}>{texts.yes}</Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
              {texts.yesDesc}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={handleNoExperience}
          activeOpacity={0.7}
        >
          <View style={[styles.iconCircle, { backgroundColor: colors.successLight }]}>
            <Ionicons name="leaf" size={28} color={colors.success} />
          </View>
          <View style={styles.optionText}>
            <Text style={[typography.bodyBold, { color: colors.text }]}>{texts.no}</Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
              {texts.noDesc}
            </Text>
          </View>
        </TouchableOpacity>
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
    marginBottom: 40,
  },
  options: {
    gap: 16,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionText: {
    flex: 1,
  },
});
