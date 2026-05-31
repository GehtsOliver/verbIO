import React, { useRef } from 'react';
import { View, Text, StyleSheet, Pressable, SafeAreaView, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme, typography } from '../../src/theme';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { Ionicons } from '@expo/vector-icons';
import { UILanguage } from '../../src/types';
import { ProgressDots } from '../../src/components/onboarding/ProgressDots';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const SCREEN_TEXTS: Record<UILanguage, {
  title: string;
  experienced: string;
  experiencedDesc: string;
  basics: string;
  basicsDesc: string;
  beginner: string;
  beginnerDesc: string;
}> = {
  en: {
    title: 'What\'s your level?',
    experienced: 'I have solid experience',
    experiencedDesc: 'We\'ll find your exact level with a short diagnostic test (~6 min).',
    basics: 'I know the basics',
    basicsDesc: 'Some vocabulary and simple grammar — we\'ll start at A2.',
    beginner: 'Starting from zero',
    beginnerDesc: 'No prior knowledge — we\'ll start at the very beginning.',
  },
  es: {
    title: '¿Cuál es tu nivel?',
    experienced: 'Tengo buena experiencia',
    experiencedDesc: 'Encontraremos tu nivel exacto con un test diagnóstico corto (~6 min).',
    basics: 'Conozco lo básico',
    basicsDesc: 'Algo de vocabulario y gramática simple — empezamos en A2.',
    beginner: 'Empiezo desde cero',
    beginnerDesc: 'Sin conocimientos previos — empezamos desde el principio.',
  },
  fr: {
    title: 'Quel est votre niveau ?',
    experienced: 'J\'ai une bonne expérience',
    experiencedDesc: 'Nous trouverons votre niveau exact avec un test diagnostique court (~6 min).',
    basics: 'Je connais les bases',
    basicsDesc: 'Du vocabulaire et de la grammaire simple — on commence à A2.',
    beginner: 'Je pars de zéro',
    beginnerDesc: 'Aucune connaissance préalable — on commence au tout début.',
  },
  de: {
    title: 'Wie ist dein Kenntnisstand?',
    experienced: 'Ich habe gute Vorkenntnisse',
    experiencedDesc: 'Wir finden dein genaues Niveau mit einem kurzen Diagnosetest (~6 Min.).',
    basics: 'Ich kenne die Grundlagen',
    basicsDesc: 'Etwas Wortschatz und einfache Grammatik — wir starten bei A2.',
    beginner: 'Ich fange bei null an',
    beginnerDesc: 'Keine Vorkenntnisse — wir starten ganz am Anfang.',
  },
};

function OptionCard({
  icon,
  iconColor,
  iconBg,
  title,
  description,
  colors,
  onPress,
}: {
  icon: string;
  iconColor: string;
  iconBg: string;
  title: string;
  description: string;
  colors: any;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const elev = useRef(new Animated.Value(3)).current;

  const animatedStyle = {
    transform: [{ scale }],
    shadowOpacity: elev.interpolate({ inputRange: [0, 10], outputRange: [0, 0.27] }),
    elevation: elev,
  };

  return (
    <AnimatedPressable
      style={[styles.optionCard, { backgroundColor: colors.card, borderColor: colors.border }, animatedStyle]}
      onPress={onPress}
      onHoverIn={() => {
        Animated.spring(scale, { toValue: 1.03, damping: 12, stiffness: 180, useNativeDriver: true }).start();
        Animated.spring(elev, { toValue: 8, damping: 12, stiffness: 180, useNativeDriver: false }).start();
      }}
      onHoverOut={() => {
        Animated.spring(scale, { toValue: 1, damping: 12, stiffness: 180, useNativeDriver: true }).start();
        Animated.spring(elev, { toValue: 3, damping: 12, stiffness: 180, useNativeDriver: false }).start();
      }}
      onPressIn={() => {
        Animated.spring(scale, { toValue: 0.97, damping: 15, stiffness: 200, useNativeDriver: true }).start();
      }}
      onPressOut={() => {
        Animated.spring(scale, { toValue: 1, damping: 12, stiffness: 180, useNativeDriver: true }).start();
        Animated.spring(elev, { toValue: 3, damping: 12, stiffness: 180, useNativeDriver: false }).start();
      }}
    >
      <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
        <Ionicons name={icon as any} size={28} color={iconColor} />
      </View>
      <View style={styles.optionText}>
        <Text style={[typography.bodyBold, { color: colors.text }]}>{title}</Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
          {description}
        </Text>
      </View>
    </AnimatedPressable>
  );
}

export default function ExperienceScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const uiLang = useSettingsStore((s) => s.uiLanguage);
  const setOnboardingStep = useSettingsStore((s) => s.setOnboardingStep);
  const setOnboarded = useSettingsStore((s) => s.setOnboarded);
  const setCefrFilter = useSettingsStore((s) => s.setCefrFilter);
  const { setCurrentLevel, setSelfAssessedLevel, completePlacementTest } = useLevelStore();
  const texts = SCREEN_TEXTS[uiLang];

  const emptyScores = { A1: { correct: 0, total: 0 }, A2: { correct: 0, total: 0 }, B1: { correct: 0, total: 0 }, B2: { correct: 0, total: 0 }, C1: { correct: 0, total: 0 }, C2: { correct: 0, total: 0 } };

  const handleExperienced = () => {
    setSelfAssessedLevel('B1');
    setOnboardingStep('placement-test');
    router.push('/diagnostic/test?fromOnboarding=true');
  };

  const handleBasics = () => {
    setSelfAssessedLevel('A2');
    setCurrentLevel('A2');
    setCefrFilter('A2');
    completePlacementTest(emptyScores, 'A2');
    setOnboardingStep('done');
    setOnboarded(true);
    router.replace('/(tabs)');
  };

  const handleBeginner = () => {
    setSelfAssessedLevel('A1');
    setCurrentLevel('A1');
    setCefrFilter('A1');
    completePlacementTest(emptyScores, 'A1');
    setOnboardingStep('done');
    setOnboarded(true);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ProgressDots total={2} current={1} />

      <View style={styles.header}>
        <Text style={[typography.h2, { color: colors.text, marginTop: 16, textAlign: 'center' }]}>
          {texts.title}
        </Text>
      </View>

      <View style={styles.options}>
        <OptionCard
          icon="rocket"
          iconColor={colors.primary}
          iconBg={colors.primaryLight}
          title={texts.experienced}
          description={texts.experiencedDesc}
          colors={colors}
          onPress={handleExperienced}
        />
        <OptionCard
          icon="bulb"
          iconColor={colors.warning}
          iconBg={colors.warning + '20'}
          title={texts.basics}
          description={texts.basicsDesc}
          colors={colors}
          onPress={handleBasics}
        />
        <OptionCard
          icon="leaf"
          iconColor={colors.success}
          iconBg={colors.successLight}
          title={texts.beginner}
          description={texts.beginnerDesc}
          colors={colors}
          onPress={handleBeginner}
        />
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
    marginBottom: 36,
  },
  options: {
    gap: 14,
    paddingHorizontal: 12,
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
