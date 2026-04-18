import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme, typography } from '../../src/theme';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { CEFRLevel, UILanguage } from '../../src/types';
import { ProgressDots } from '../../src/components/onboarding/ProgressDots';

const LEVEL_INFO: {
  level: CEFRLevel;
  title: Record<UILanguage, string>;
  description: Record<UILanguage, string>;
}[] = [
  {
    level: 'A1',
    title: { en: 'Beginner', es: 'Principiante', fr: 'Débutant', de: 'Anfänger' },
    description: {
      en: 'I know very basic words and phrases.',
      es: 'Conozco palabras y frases muy básicas.',
      fr: 'Je connais des mots et phrases très basiques.',
      de: 'Ich kenne sehr grundlegende Wörter und Sätze.',
    },
  },
  {
    level: 'A2',
    title: { en: 'Elementary', es: 'Elemental', fr: 'Élémentaire', de: 'Grundlegend' },
    description: {
      en: 'I can handle simple everyday conversations.',
      es: 'Puedo manejar conversaciones cotidianas simples.',
      fr: 'Je peux gérer des conversations quotidiennes simples.',
      de: 'Ich kann einfache Alltagsgespräche führen.',
    },
  },
  {
    level: 'B1',
    title: { en: 'Intermediate', es: 'Intermedio', fr: 'Intermédiaire', de: 'Mittelstufe' },
    description: {
      en: 'I can discuss familiar topics and express opinions.',
      es: 'Puedo discutir temas conocidos y expresar opiniones.',
      fr: 'Je peux discuter de sujets familiers et exprimer des opinions.',
      de: 'Ich kann über vertraute Themen diskutieren und Meinungen äußern.',
    },
  },
  {
    level: 'B2',
    title: { en: 'Upper Intermediate', es: 'Intermedio Alto', fr: 'Intermédiaire Supérieur', de: 'Obere Mittelstufe' },
    description: {
      en: 'I can interact fluently with native speakers.',
      es: 'Puedo interactuar con fluidez con hablantes nativos.',
      fr: 'Je peux interagir couramment avec des locuteurs natifs.',
      de: 'Ich kann fließend mit Muttersprachlern interagieren.',
    },
  },
  {
    level: 'C1',
    title: { en: 'Advanced', es: 'Avanzado', fr: 'Avancé', de: 'Fortgeschritten' },
    description: {
      en: 'I can express complex ideas spontaneously and precisely.',
      es: 'Puedo expresar ideas complejas de forma espontánea y precisa.',
      fr: 'Je peux exprimer des idées complexes spontanément et précisément.',
      de: 'Ich kann komplexe Ideen spontan und präzise ausdrücken.',
    },
  },
  {
    level: 'C2',
    title: { en: 'Mastery', es: 'Dominio', fr: 'Maîtrise', de: 'Beherrschung' },
    description: {
      en: 'I can understand virtually everything and express myself with precision and nuance.',
      es: 'Puedo entender prácticamente todo y expresarme con precisión y matiz.',
      fr: 'Je comprends pratiquement tout et peux m\'exprimer avec précision et nuance.',
      de: 'Ich kann praktisch alles verstehen und mich präzise und nuanciert ausdrücken.',
    },
  },
];

const SCREEN_TEXTS: Record<UILanguage, { title: string; subtitle: string }> = {
  en: { title: 'How would you rate your level?', subtitle: 'This helps us find the right starting point for you.' },
  es: { title: '¿Cómo calificarías tu nivel?', subtitle: 'Esto nos ayuda a encontrar el punto de partida adecuado.' },
  fr: { title: 'Comment évaluez-vous votre niveau ?', subtitle: 'Cela nous aide à trouver le bon point de départ.' },
  de: { title: 'Wie schätzt du dein Niveau ein?', subtitle: 'Das hilft uns, den richtigen Startpunkt zu finden.' },
};

export default function SelfAssessmentScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const uiLang = useSettingsStore((s) => s.uiLanguage);
  const setOnboardingStep = useSettingsStore((s) => s.setOnboardingStep);
  const setSelfAssessedLevel = useLevelStore((s) => s.setSelfAssessedLevel);
  const texts = SCREEN_TEXTS[uiLang];

  const handleSelect = (level: CEFRLevel) => {
    setSelfAssessedLevel(level);
    setOnboardingStep('placement-test');
    router.push('/onboarding/placement-test');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ProgressDots total={4} current={2} />

      <View style={styles.header}>
        <Text style={[typography.h2, { color: colors.text, textAlign: 'center' }]}>
          {texts.title}
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 8, textAlign: 'center' }]}>
          {texts.subtitle}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.levelList} showsVerticalScrollIndicator={false}>
        {LEVEL_INFO.map((info) => (
          <TouchableOpacity
            key={info.level}
            style={[styles.levelCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => handleSelect(info.level)}
            activeOpacity={0.7}
          >
            <View style={[styles.levelBadge, { backgroundColor: colors.primaryLight }]}>
              <Text style={[typography.h3, { color: colors.primary }]}>{info.level}</Text>
            </View>
            <View style={styles.levelText}>
              <Text style={[typography.bodyBold, { color: colors.text }]}>
                {info.title[uiLang]}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                {info.description[uiLang]}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
    marginBottom: 24,
  },
  levelList: {
    gap: 12,
    paddingBottom: 32,
  },
  levelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  levelBadge: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  levelText: {
    flex: 1,
  },
});
