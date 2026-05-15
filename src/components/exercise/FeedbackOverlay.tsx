import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Modal, ActivityIndicator, ScrollView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { hapticSuccess, hapticError } from '../../utils/haptics';
import { playSound } from '../../utils/sounds';
import { AnswerResult, Exercise } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { explainAnswer, ExplainerContext, validateAlternativeAnswer, shouldValidateWithLLM, isOnline, ValidationContext } from '../../utils/llm-explainer';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  result: AnswerResult | null;
  visible: boolean;
  onNext: () => void;
  autoAdvance?: boolean;
  exercise?: Exercise | null;
  grammarRule?: string;
  practiceLanguage?: string;
  uiLanguage?: string;
  onFinalResult?: (correct: boolean) => void;
}

export function FeedbackOverlay({
  result,
  visible,
  onNext,
  autoAdvance = true,
  exercise,
  grammarRule,
  practiceLanguage,
  uiLanguage,
  onFinalResult,
}: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finalResultCalledRef = useRef(false);

  const [llmExplanation, setLlmExplanation] = useState<string | null>(null);
  const [llmLoading, setLlmLoading] = useState(false);
  const [pendingValidation, setPendingValidation] = useState(false);
  const [finalVerdict, setFinalVerdict] = useState<'correct' | 'incorrect' | null>(null);
  const [validationReason, setValidationReason] = useState<string | null>(null);

  const iconScale = useSharedValue(0);
  const contentOpacity = useSharedValue(0);

  const emitFinalResult = (correct: boolean) => {
    if (!finalResultCalledRef.current) {
      finalResultCalledRef.current = true;
      onFinalResult?.(correct);
    }
  };

  useEffect(() => {
    if (visible && result) {
      iconScale.value = 0;
      contentOpacity.value = 0;
      finalResultCalledRef.current = false;

      if (result.correct) {
        setFinalVerdict('correct');
        setPendingValidation(false);
        iconScale.value = withSpring(1, { damping: 8, stiffness: 200 });
        contentOpacity.value = withDelay(200, withTiming(1, { duration: 300 }));
        hapticSuccess();
        playSound('correct');
        emitFinalResult(true);
        if (autoAdvance && !result.nearMiss && !result.accentWarning) {
          timerRef.current = setTimeout(() => onNext(), 1200);
        }
      } else if (exercise && practiceLanguage && shouldValidateWithLLM(exercise.type)) {
        setPendingValidation(true);
        setFinalVerdict(null);
        iconScale.value = withSpring(1, { damping: 8, stiffness: 200 });
        contentOpacity.value = withDelay(200, withTiming(1, { duration: 300 }));
        runValidation();
      } else {
        setFinalVerdict('incorrect');
        setPendingValidation(false);
        iconScale.value = withSpring(1, { damping: 8, stiffness: 200 });
        contentOpacity.value = withDelay(200, withTiming(1, { duration: 300 }));
        hapticError();
        playSound('wrong');
        emitFinalResult(false);
      }
    }

    if (!visible) {
      setLlmExplanation(null);
      setLlmLoading(false);
      setPendingValidation(false);
      setFinalVerdict(null);
      setValidationReason(null);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [visible, result]);

  const runValidation = async () => {
    if (!result || !exercise || !practiceLanguage) {
      resolveAsIncorrect();
      return;
    }

    const online = await isOnline();
    if (!online) {
      resolveAsIncorrect();
      return;
    }

    const sentence =
      'sentence' in exercise ? exercise.sentence :
      'sourceSentence' in exercise ? exercise.sourceSentence :
      undefined;

    const instruction =
      'instruction' in exercise ? exercise.instruction : undefined;

    const ctx: ValidationContext = {
      userAnswer: result.userAnswer,
      expectedAnswer: result.correctAnswer,
      exerciseType: exercise.type,
      practiceLanguage,
      uiLanguage,
      tense: exercise.tense,
      verb: exercise.verb || undefined,
      sentence,
      instruction,
    };

    try {
      const validation = await validateAlternativeAnswer(ctx);
      if (validation.accepted) {
        resolveAsCorrect(validation.reason);
      } else {
        resolveAsIncorrect();
      }
    } catch {
      resolveAsIncorrect();
    }
  };

  const resolveAsCorrect = (reason?: string) => {
    setPendingValidation(false);
    setFinalVerdict('correct');
    setValidationReason(reason ?? null);
    hapticSuccess();
    playSound('correct');
    emitFinalResult(true);
  };

  const resolveAsIncorrect = () => {
    setPendingValidation(false);
    setFinalVerdict('incorrect');
    hapticError();
    playSound('wrong');
    emitFinalResult(false);
  };

  const handleExplain = async () => {
    if (!result || !exercise || !practiceLanguage || !uiLanguage) return;

    setLlmLoading(true);

    const sentence =
      'sentence' in exercise ? exercise.sentence :
      'sourceSentence' in exercise ? exercise.sourceSentence :
      undefined;

    const ctx: ExplainerContext = {
      exerciseType: exercise.type,
      sentence,
      userAnswer: result.userAnswer,
      correctAnswer: result.correctAnswer,
      tense: exercise.tense,
      verb: exercise.verb || undefined,
      grammarRule,
      practiceLanguage,
      uiLanguage,
    };

    try {
      const explanation = await explainAnswer(ctx);
      if (explanation) setLlmExplanation(explanation);
    } catch {
      // silent
    } finally {
      setLlmLoading(false);
    }
  };

  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  if (!result) return null;

  const isCorrect = finalVerdict === 'correct';
  const isIncorrect = finalVerdict === 'incorrect';
  const isPending = pendingValidation;

  const accentColor = isPending ? colors.primary : isCorrect ? colors.success : colors.error;
  const bgTint = isPending ? colors.primary + '10' : isCorrect ? colors.success + '10' : colors.error + '10';
  const canExplain = isIncorrect && exercise && practiceLanguage && uiLanguage;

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
          <View style={[styles.headerRow, { backgroundColor: bgTint }]}>
            {isPending ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <Animated.View style={iconAnimatedStyle}>
                <Text style={styles.icon}>{isCorrect ? '✓' : '✗'}</Text>
              </Animated.View>
            )}
            <Text
              style={[
                typography.h2,
                { color: accentColor, marginLeft: 10 },
              ]}
            >
              {isPending
                ? t('exercise.validating', { defaultValue: 'Checking alternative...' })
                : isCorrect
                  ? t('common.correct')
                  : t('common.incorrect')}
            </Text>
          </View>

          <Animated.View style={[styles.body, contentAnimatedStyle]}>
            <ScrollView style={styles.scrollBody} showsVerticalScrollIndicator={false}>
              {result.accentWarning && isCorrect && (
                <View style={[styles.warningBanner, { backgroundColor: colors.warningLight }]}>
                  <Text style={[typography.caption, { color: colors.warning }]}>
                    {t('exercise.accentWarning', { correct: result.correctAnswer })}
                  </Text>
                </View>
              )}

              {result.nearMiss && !result.accentWarning && isCorrect && (
                <View style={[styles.warningBanner, { backgroundColor: colors.warningLight }]}>
                  <Text style={[typography.caption, { color: colors.warning }]}>
                    {t('exercise.nearMiss', { correct: result.correctAnswer })}
                  </Text>
                </View>
              )}

              {isCorrect && validationReason && (
                <View style={[styles.llmCard, { backgroundColor: colors.success + '12' }]}>
                  <View style={styles.llmHeader}>
                    <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                    <Text style={[typography.captionBold, { color: colors.success, marginLeft: 6 }]}>
                      {t('exercise.alternativeAccepted', { defaultValue: 'Valid alternative' })}
                    </Text>
                  </View>
                  <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                    {validationReason}
                  </Text>
                </View>
              )}

              {isIncorrect && (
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

                  {canExplain && !llmExplanation && !llmLoading && (
                    <Button
                      title={t('exercise.explainMore', { defaultValue: 'Explain' })}
                      onPress={handleExplain}
                      variant="outline"
                      icon={<Ionicons name="bulb-outline" size={18} color={colors.primary} />}
                      style={{ marginTop: 14, width: '100%' }}
                    />
                  )}

                  {llmLoading && (
                    <View style={styles.llmLoadingRow}>
                      <ActivityIndicator size="small" color={colors.primary} />
                      <Text style={[typography.caption, { color: colors.textSecondary, marginLeft: 8 }]}>
                        {t('exercise.thinking', { defaultValue: '...' })}
                      </Text>
                    </View>
                  )}

                  {llmExplanation && (
                    <View style={[styles.llmCard, { backgroundColor: colors.primaryLight }]}>
                      <View style={styles.llmHeader}>
                        <Ionicons name="bulb" size={16} color={colors.primary} />
                        <Text style={[typography.captionBold, { color: colors.primary, marginLeft: 6 }]}>
                          {t('exercise.aiExplanation', { defaultValue: 'AI Explanation' })}
                        </Text>
                      </View>
                      <Text style={[typography.body, { color: colors.text, lineHeight: 22, marginTop: 8 }]}>
                        {llmExplanation.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
                          part.startsWith('**') && part.endsWith('**')
                            ? <Text key={i} style={{ fontWeight: '700' }}>{part.slice(2, -2)}</Text>
                            : part
                        )}
                      </Text>
                    </View>
                  )}
                </>
              )}
            </ScrollView>

            {!isPending && (
              <Button
                title={t('common.next')}
                onPress={() => {
                  if (timerRef.current) {
                    clearTimeout(timerRef.current);
                    timerRef.current = null;
                  }
                  onNext();
                }}
                style={{ marginTop: 16, width: '100%' }}
              />
            )}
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
    maxHeight: '80%',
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
  body: {},
  scrollBody: {
    maxHeight: 300,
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
  llmLoadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  llmCard: {
    padding: 14,
    borderRadius: 12,
    marginTop: 14,
    width: '100%',
  },
  llmHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
