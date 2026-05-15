import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Platform, StyleProp, TextStyle } from 'react-native';
import { useTheme } from '../../theme';
import { translateWord, getCachedTranslation, fetchDistractors } from '../../utils/llm-word-translator';
import { useVocabStore } from '../../stores/vocab-store';
import type { PracticeLanguage, UILanguage } from '../../types';

interface TappableTextProps {
  text: string;
  sentence: string;
  practiceLanguage: string;
  uiLanguage: string;
  style?: StyleProp<TextStyle>;
}

const LAYOUT_KEYS = new Set([
  'margin', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight',
  'marginHorizontal', 'marginVertical', 'textAlign', 'alignSelf',
  'padding', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight',
  'paddingHorizontal', 'paddingVertical', 'width', 'maxWidth',
]);

function splitStyles(style: StyleProp<TextStyle>): { layout: Record<string, any>; text: Record<string, any> } {
  const layout: Record<string, any> = {};
  const text: Record<string, any> = {};
  const flat = StyleSheet.flatten(style) || {};
  for (const [key, value] of Object.entries(flat)) {
    if (LAYOUT_KEYS.has(key)) {
      layout[key] = value;
      if (key === 'textAlign') text[key] = value;
    } else {
      text[key] = value;
    }
  }
  return { layout, text };
}

export function TappableText({ text, sentence, practiceLanguage, uiLanguage, style }: TappableTextProps) {
  const { colors } = useTheme();
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const [translation, setTranslation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { layout: layoutStyle, text: textStyle } = useMemo(() => splitStyles(style), [style]);

  const handleWordPress = useCallback(async (word: string) => {
    const clean = word.replace(/[.,;:!?¿¡«»"'()[\]{}—–…]/g, '').trim();
    if (!clean || clean.length < 2) return;

    if (activeWord === clean) {
      setActiveWord(null);
      setTranslation(null);
      return;
    }

    setActiveWord(clean);

    const collectToVocab = (word: string, trans: string) => {
      const store = useVocabStore.getState();
      store.collectWord(
        practiceLanguage as PracticeLanguage,
        word,
        trans,
        uiLanguage as UILanguage,
        sentence,
        'lookup',
      );
      const existing = store.items[practiceLanguage as PracticeLanguage]?.[word.toLowerCase()];
      if (!existing?.distractors?.length && trans) {
        fetchDistractors(word, trans, practiceLanguage, uiLanguage).then((d) => {
          if (d.length > 0) {
            useVocabStore.getState().setDistractors(practiceLanguage as PracticeLanguage, word.toLowerCase(), d);
          }
        });
      }
    };

    const cached = getCachedTranslation(clean, practiceLanguage, uiLanguage);
    if (cached) {
      setTranslation(cached);
      collectToVocab(clean, cached);
      return;
    }

    setTranslation(null);
    setLoading(true);
    try {
      const result = await translateWord(clean, sentence, practiceLanguage, uiLanguage);
      setTranslation(result || null);
      if (result) collectToVocab(clean, result);
    } catch {
      setTranslation(null);
    } finally {
      setLoading(false);
    }
  }, [activeWord, practiceLanguage, uiLanguage, sentence]);

  if (!text) {
    return <Text style={style}>{text}</Text>;
  }

  const words = text.split(/(\s+)/);

  return (
    <View style={layoutStyle}>
      <View style={[styles.wordWrap, layoutStyle.textAlign === 'center' && styles.wordWrapCenter]}>
        {words.map((segment, i) => {
          if (/^\s+$/.test(segment)) {
            return <Text key={i} style={textStyle}>{' '}</Text>;
          }

          const clean = segment.replace(/[.,;:!?¿¡«»"'()[\]{}—–…]/g, '').trim();
          const isActive = activeWord === clean;
          const tappable = clean.length >= 2;

          if (!tappable) {
            return <Text key={i} style={textStyle}>{segment}</Text>;
          }

          return (
            <TouchableOpacity
              key={i}
              onPress={() => handleWordPress(segment)}
              activeOpacity={0.6}
              style={[
                isActive && { backgroundColor: colors.primaryLight, borderRadius: 4 },
                Platform.OS === 'web' && ({ cursor: 'pointer' } as any),
              ]}
            >
              <Text style={[textStyle, isActive && styles.activeWord]}>
                {segment}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {activeWord && (
        <View style={[styles.tooltip, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.tooltipWord, { color: colors.primary }]}>{activeWord}</Text>
          {loading ? (
            <ActivityIndicator size="small" color={colors.primary} style={{ marginLeft: 8 }} />
          ) : translation ? (
            <Text style={[styles.tooltipTranslation, { color: colors.text }]}>{translation}</Text>
          ) : (
            <Text style={[styles.tooltipTranslation, { color: colors.textMuted }]}>…</Text>
          )}
          <TouchableOpacity
            onPress={() => { setActiveWord(null); setTranslation(null); }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={[styles.tooltipClose, { color: colors.textMuted }]}>✕</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wordWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
  },
  wordWrapCenter: {
    justifyContent: 'center',
  },
  activeWord: {
    textDecorationLine: 'underline',
  },
  tooltip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  tooltipWord: {
    fontSize: 14,
    fontWeight: '700',
  },
  tooltipTranslation: {
    fontSize: 14,
    marginLeft: 8,
    flex: 1,
  },
  tooltipClose: {
    fontSize: 14,
    marginLeft: 8,
    padding: 2,
  },
});
