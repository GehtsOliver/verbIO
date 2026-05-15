import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useDiagnosticStore } from '../../src/stores/diagnostic-store';
import { Button } from '../../src/components/ui/Button';

export default function DiagnosticIntroScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const latestResult = useDiagnosticStore((s) => s.getLatestResult(practiceLanguage));

  const lastTestDate = latestResult
    ? new Date(latestResult.completedAt).toLocaleDateString()
    : null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="pulse" size={48} color={colors.primary} />
        </View>

        <Text style={[typography.h2, { color: colors.text, textAlign: 'center', marginTop: 24 }]}>
          {t('diagnostic.title')}
        </Text>

        <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center', marginTop: 12, lineHeight: 22 }]}>
          {t('diagnostic.introDescription')}
        </Text>

        <View style={styles.infoCards}>
          <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="time-outline" size={20} color={colors.primary} />
            <Text style={[typography.body, { color: colors.text, marginLeft: 10 }]}>
              {t('diagnostic.duration')}
            </Text>
          </View>
          <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="layers-outline" size={20} color={colors.primary} />
            <Text style={[typography.body, { color: colors.text, marginLeft: 10 }]}>
              {t('diagnostic.areas')}
            </Text>
          </View>
          <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="analytics-outline" size={20} color={colors.primary} />
            <Text style={[typography.body, { color: colors.text, marginLeft: 10 }]}>
              {t('diagnostic.adaptive')}
            </Text>
          </View>
        </View>

        {lastTestDate && (
          <View style={[styles.previousResult, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="checkmark-circle" size={18} color={colors.primary} />
            <Text style={[typography.caption, { color: colors.primary, marginLeft: 8 }]}>
              {t('diagnostic.lastTest', { date: lastTestDate, level: latestResult!.overallLevel })}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.bottom}>
        <Button
          title={lastTestDate ? t('diagnostic.retakeTest') : t('diagnostic.startTest')}
          onPress={() => router.replace('/diagnostic/test')}
          style={{ width: '100%' }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    padding: 16,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    maxWidth: 480,
    alignSelf: 'center',
    width: '100%',
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCards: {
    marginTop: 28,
    gap: 10,
    width: '100%',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  previousResult: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  bottom: {
    padding: 24,
    maxWidth: 480,
    alignSelf: 'center',
    width: '100%',
  },
});
