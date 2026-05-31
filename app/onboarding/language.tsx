import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, Pressable, SafeAreaView, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme, typography } from '../../src/theme';
import { useSettingsStore } from '../../src/stores/settings-store';
import { PracticeLanguage, UILanguage } from '../../src/types';
import { ProgressDots } from '../../src/components/onboarding/ProgressDots';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const FLAGS: Record<PracticeLanguage, any> = {
  en: require('../../assets/images/flags/gb.png'),
  es: require('../../assets/images/flags/es.png'),
  fr: require('../../assets/images/flags/fr.png'),
  de: require('../../assets/images/flags/de.png'),
};

const LANGUAGES: { id: PracticeLanguage; label: string }[] = [
  { id: 'es', label: 'Español' },
  { id: 'fr', label: 'Français' },
  { id: 'de', label: 'Deutsch' },
  { id: 'en', label: 'English' },
];

const SCREEN_TEXTS: Record<UILanguage, { subtitle: string }> = {
  en: { subtitle: 'Which grammar do you want to practice?' },
  es: { subtitle: '¿Qué gramática quieres practicar?' },
  fr: { subtitle: 'Quelle grammaire voulez-vous pratiquer ?' },
  de: { subtitle: 'Welche Grammatik möchtest du üben?' },
};

function FlagCard({
  lang,
  label,
  colors,
  onPress,
}: {
  lang: PracticeLanguage;
  label: string;
  colors: any;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const elevation = useRef(new Animated.Value(3)).current;

  const animatedStyle = {
    transform: [{ scale }],
    shadowOpacity: elevation.interpolate({ inputRange: [0, 10], outputRange: [0, 0.27] }),
    elevation,
  };

  const handleHoverIn = () => {
    Animated.spring(scale, { toValue: 1.06, damping: 12, stiffness: 180, useNativeDriver: true }).start();
    Animated.spring(elevation, { toValue: 8, damping: 12, stiffness: 180, useNativeDriver: false }).start();
  };

  const handleHoverOut = () => {
    Animated.spring(scale, { toValue: 1, damping: 12, stiffness: 180, useNativeDriver: true }).start();
    Animated.spring(elevation, { toValue: 3, damping: 12, stiffness: 180, useNativeDriver: false }).start();
  };

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.95, damping: 15, stiffness: 200, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, damping: 12, stiffness: 180, useNativeDriver: true }).start();
    Animated.spring(elevation, { toValue: 3, damping: 12, stiffness: 180, useNativeDriver: false }).start();
  };

  return (
    <AnimatedPressable
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }, animatedStyle]}
      onPress={onPress}
      onHoverIn={handleHoverIn}
      onHoverOut={handleHoverOut}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Image source={FLAGS[lang]} style={styles.flagImage} resizeMode="cover" />
      <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 10 }]}>
        {label}
      </Text>
    </AnimatedPressable>
  );
}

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
      <ProgressDots total={2} current={0} />

      <View style={styles.header}>
        <Text style={[typography.h2, { color: colors.text, marginTop: 16, textAlign: 'center' }]}>
          {texts.subtitle}
        </Text>
      </View>

      <View style={styles.grid}>
        {LANGUAGES.map((lang) => (
          <FlagCard
            key={lang.id}
            lang={lang.id}
            label={lang.label}
            colors={colors}
            onPress={() => handleSelect(lang.id)}
          />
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
    marginBottom: 36,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 12,
  },
  card: {
    width: '44%',
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  flagImage: {
    width: 96,
    height: 64,
    borderRadius: 6,
  },
});
