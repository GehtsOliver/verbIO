import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Modal } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { hapticSuccess, hapticError, hapticMedium } from '../../utils/haptics';
import { playSound } from '../../utils/sounds';
import { AnswerResult } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { Button } from '../ui/Button';
import { XPPopup } from '../animations/XPPopup';
import { ComboCounter } from '../animations/ComboCounter';
import { useTranslation } from 'react-i18next';

interface Props {
  result: AnswerResult | null;
  visible: boolean;
  onNext: () => void;
  xpEarned?: number;
  combo?: number;
  autoAdvance?: boolean;
}

export function FeedbackOverlay({
  result,
  visible,
  onNext,
  xpEarned = 0,
  combo = 0,
  autoAdvance = true,
}: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const iconScale = useSharedValue(0);
  const contentOpacity = useSharedValue(0);

  useEffect(() => {
    if (visible && result) {
      iconScale.value = 0;
      contentOpacity.value = 0;

      iconScale.value = withSpring(1, { damping: 8, stiffness: 200 });
      contentOpacity.value = withDelay(200, withTiming(1, { duration: 300 }));

      if (result.correct) {
        hapticSuccess();
        playSound('correct');
        if (combo >= 5) {
          hapticMedium();
          playSound('combo');
        }
        // Auto-advance for correct answers
        if (autoAdvance) {
          timerRef.current = setTimeout(() => {
            onNext();
          }, 1200);
        }
      } else {
        hapticError();
        playSound('wrong');
      }
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [visible, result]);

  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  if (!result) return null;

  const isCorrect = result.correct;
  const accentColor = isCorrect ? colors.success : colors.error;
  const bgTint = isCorrect ? colors.success + '10' : colors.error + '10';

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={[styles.overlay, { backgroundColor: colors.overlay }]}>
        <View
          style={[
            styles.content,
            {
              backgroundColor: colors.card,
              borderTopColor: accentColor,
            },
          ]}
        >
          {/* Icon + Header */}
          <View style={[styles.headerRow, { backgroundColor: bgTint }]}>
            <Animated.View style={iconAnimatedStyle}>
              <Text style={styles.icon}>{isCorrect ? '✓' : '✗'}</Text>
            </Animated.View>
            <Text
              style={[
                typography.h2,
                { color: accentColor, marginLeft: 10 },
              ]}
            >
              {isCorrect ? t('common.correct') : t('common.incorrect')}
            </Text>

            {/* Combo badge (correct only) */}
            {isCorrect && combo >= 2 && (
              <View style={styles.comboBadge}>
                <ComboCounter combo={combo} />
              </View>
            )}
          </View>

          {/* XP popup (correct only) */}
          {isCorrect && xpEarned > 0 && (
            <XPPopup amount={xpEarned} visible={visible} />
          )}

          {/* Content area */}
          <Animated.View style={[styles.body, contentAnimatedStyle]}>
            {result.accentWarning && (
              <View
                style={[styles.warningBanner, { backgroundColor: colors.warningLight }]}
              >
                <Text style={[typography.caption, { color: colors.warning }]}>
                  {t('exercise.accentWarning', { correct: result.correctAnswer })}
                </Text>
              </View>
            )}

            {!isCorrect && (
              <>
                <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 4 }]}>
                  {t('exercise.explanation')}:
                </Text>
                <Text style={[typography.bodyBold, { color: colors.text, marginBottom: 8 }]}>
                  {result.explanation}
                </Text>
                <View style={[styles.correctionRow, { backgroundColor: colors.error + '12' }]}>
                  <Text style={[typography.caption, { color: colors.error, textDecorationLine: 'line-through' }]}>
                    {result.userAnswer}
                  </Text>
                  <Text style={[typography.caption, { color: colors.textMuted }]}> → </Text>
                  <Text style={[typography.bodyBold, { color: colors.success }]}>
                    {result.correctAnswer}
                  </Text>
                </View>
              </>
            )}

            {/* Button: always visible for wrong, tap-to-skip for correct */}
            <Button
              title={isCorrect ? t('common.next') : t('common.next')}
              onPress={() => {
                if (timerRef.current) {
                  clearTimeout(timerRef.current);
                  timerRef.current = null;
                }
                onNext();
              }}
              style={{ marginTop: 20, width: '100%' }}
            />
          </Animated.View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  content: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 4,
    padding: 24,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  icon: {
    fontSize: 28,
    fontWeight: '800',
  },
  comboBadge: {
    marginLeft: 'auto',
  },
  body: {
    alignItems: 'center',
  },
  warningBanner: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    width: '100%',
  },
  correctionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    width: '100%',
  },
});
