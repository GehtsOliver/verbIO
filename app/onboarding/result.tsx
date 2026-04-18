import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme, typography } from '../../src/theme';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { CEFRLevel, UILanguage } from '../../src/types';
import { LEVEL_COLORS } from '../../src/theme/colors';
import { Loro } from '../../src/components/mascot/Lingo';
import { ProgressDots } from '../../src/components/onboarding/ProgressDots';

const LEVEL_NAMES: Record<CEFRLevel, Record<UILanguage, string>> = {
  A1: { en: 'Beginner', es: 'Principiante', fr: 'Débutant', de: 'Anfänger' },
  A2: { en: 'Elementary', es: 'Elemental', fr: 'Élémentaire', de: 'Grundlegend' },
  B1: { en: 'Intermediate', es: 'Intermedio', fr: 'Intermédiaire', de: 'Mittelstufe' },
  B2: { en: 'Upper Intermediate', es: 'Intermedio Alto', fr: 'Intermédiaire Supérieur', de: 'Obere Mittelstufe' },
  C1: { en: 'Advanced', es: 'Avanzado', fr: 'Avancé', de: 'Fortgeschritten' },
  C2: { en: 'Mastery', es: 'Dominio', fr: 'Maîtrise', de: 'Beherrschung' },
};

const SCREEN_TEXTS: Record<UILanguage, {
  title: string;
  yourLevel: string;
  description: string;
  start: string;
}> = {
  en: { title: 'Test Complete!', yourLevel: 'Your level is', description: 'We have personalized your learning path based on your results.', start: 'Start Learning' },
  es: { title: '¡Test completado!', yourLevel: 'Tu nivel es', description: 'Hemos personalizado tu ruta de aprendizaje según tus resultados.', start: 'Empezar a aprender' },
  fr: { title: 'Test terminé !', yourLevel: 'Votre niveau est', description: 'Nous avons personnalisé votre parcours d\'apprentissage en fonction de vos résultats.', start: 'Commencer à apprendre' },
  de: { title: 'Test abgeschlossen!', yourLevel: 'Dein Niveau ist', description: 'Wir haben deinen Lernpfad basierend auf deinen Ergebnissen personalisiert.', start: 'Jetzt lernen' },
};

export default function ResultScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const uiLang = useSettingsStore((s) => s.uiLanguage);
  const setOnboarded = useSettingsStore((s) => s.setOnboarded);
  const setOnboardingStep = useSettingsStore((s) => s.setOnboardingStep);
  const currentLevel = useLevelStore((s) => s.currentLevel);
  const texts = SCREEN_TEXTS[uiLang];
  const levelColor = LEVEL_COLORS[currentLevel];

  // Entrance animations
  const mascotScale = useRef(new Animated.Value(0)).current;
  const levelScale = useRef(new Animated.Value(0)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const buttonTranslateY = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(mascotScale, {
        toValue: 1,
        tension: 60,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.spring(levelScale, {
          toValue: 1,
          tension: 80,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(contentOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(buttonTranslateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(contentOpacity, {
          toValue: 1,
          duration: 1,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const handleStart = () => {
    setOnboardingStep('done');
    setOnboarded(true);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ProgressDots total={4} current={3} />

      <View style={styles.content}>
        <Animated.View style={{ transform: [{ scale: mascotScale }] }}>
          <Loro size={100} emotion="celebrating" />
        </Animated.View>

        <Animated.View style={{ opacity: contentOpacity }}>
          <Text style={[typography.h1, { color: colors.text, marginTop: 20, textAlign: 'center' }]}>
            {texts.title}
          </Text>

          <Text style={[typography.body, { color: colors.textSecondary, marginTop: 8, textAlign: 'center' }]}>
            {texts.yourLevel}
          </Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.levelDisplay,
            {
              backgroundColor: levelColor + '15',
              borderColor: levelColor + '40',
              transform: [{ scale: levelScale }],
            },
          ]}
        >
          <Text style={[styles.levelText, { color: levelColor }]}>
            {currentLevel}
          </Text>
          <Text style={[typography.h3, { color: levelColor, marginTop: 4 }]}>
            {LEVEL_NAMES[currentLevel][uiLang]}
          </Text>
        </Animated.View>

        <Animated.View style={{ opacity: contentOpacity }}>
          <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center', marginTop: 24, paddingHorizontal: 16 }]}>
            {texts.description}
          </Text>
        </Animated.View>
      </View>

      <Animated.View style={{ transform: [{ translateY: buttonTranslateY }], opacity: contentOpacity }}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={handleStart}
          activeOpacity={0.8}
        >
          <Text style={[typography.button, { color: '#FFFFFF' }]}>{texts.start}</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelDisplay: {
    marginTop: 20,
    paddingHorizontal: 40,
    paddingVertical: 24,
    borderRadius: 20,
    borderWidth: 2,
    alignItems: 'center',
  },
  levelText: {
    fontSize: 48,
    fontWeight: '800',
    lineHeight: 56,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
});
