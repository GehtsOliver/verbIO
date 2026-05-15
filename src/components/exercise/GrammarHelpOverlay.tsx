import React from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { GrammarExplanation } from '../../types/curriculum';
import { UILanguage } from '../../types';

function renderFormattedText(
  text: string,
  baseStyle: any,
  boldStyle: any,
) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith('**') && part.endsWith('**')
      ? <Text key={i} style={boldStyle}>{part.slice(2, -2)}</Text>
      : part
  );
}

interface Props {
  visible: boolean;
  explanation: GrammarExplanation;
  uiLanguage: UILanguage;
  onClose: () => void;
}

export function GrammarHelpOverlay({ visible, explanation, uiLanguage, onClose }: Props) {
  const { colors } = useTheme();

  const ruleText = explanation.rule[uiLanguage];
  const paragraphs = ruleText.split('\n');

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.sheet, { backgroundColor: colors.card }]}>
          <View style={styles.handleRow}>
            <View style={[styles.handle, { backgroundColor: colors.border }]} />
          </View>

          <View style={styles.headerRow}>
            <Ionicons name="book-outline" size={22} color={colors.primary} />
            <Text style={[typography.h3, { color: colors.text, marginLeft: 8, flex: 1 }]}>
              {uiLanguage === 'de' ? 'Grammatik-Referenz' : uiLanguage === 'fr' ? 'Référence' : uiLanguage === 'es' ? 'Referencia' : 'Grammar Reference'}
            </Text>
            <TouchableOpacity onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
            <View style={[styles.ruleCard, { backgroundColor: colors.primaryLight }]}>
              {paragraphs.map((para, pi) => {
                const trimmed = para.trim();
                if (!trimmed) return <View key={pi} style={{ height: 6 }} />;

                if (trimmed.startsWith('• ') || trimmed.startsWith('- ')) {
                  const bulletText = trimmed.slice(2);
                  return (
                    <View key={pi} style={styles.bulletRow}>
                      <Text style={[typography.body, { color: colors.primary, marginRight: 8 }]}>•</Text>
                      <Text style={[typography.body, { color: colors.text, lineHeight: 22, flex: 1 }]}>
                        {renderFormattedText(bulletText, { color: colors.text }, { fontWeight: '700' })}
                      </Text>
                    </View>
                  );
                }

                return (
                  <Text key={pi} style={[typography.body, { color: colors.text, lineHeight: 22, marginBottom: 6 }]}>
                    {renderFormattedText(trimmed, { color: colors.text }, { fontWeight: '700' })}
                  </Text>
                );
              })}
            </View>

            {explanation.examples.length > 0 && (
              <View style={styles.examplesSection}>
                <Text style={[typography.captionBold, { color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }]}>
                  {uiLanguage === 'de' ? 'Beispiele' : uiLanguage === 'fr' ? 'Exemples' : uiLanguage === 'es' ? 'Ejemplos' : 'Examples'}
                </Text>
                {explanation.examples.map((ex, i) => (
                  <View key={i} style={[styles.exampleCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[typography.bodyBold, { color: colors.text }]}>
                      {ex.sentence}
                    </Text>
                    <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                      {ex.translation[uiLanguage]}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.bottomPadding} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '70%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 20,
  },
  handleRow: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 6,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  body: {
    paddingHorizontal: 20,
  },
  ruleCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 4,
    marginBottom: 4,
  },
  examplesSection: {
    marginTop: 4,
  },
  exampleCard: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
  bottomPadding: {
    height: 20,
  },
});
