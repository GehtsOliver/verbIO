import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, LayoutAnimation } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { Verb, Tense, TenseDefinition } from '../../types';

interface Props {
  verb: Verb;
  tenseDefinition: TenseDefinition;
  expanded: boolean;
  onToggle: () => void;
}

export function ConjugationTable({ verb, tenseDefinition, expanded, onToggle }: Props) {
  const { colors } = useTheme();
  const conjugation = verb.conjugations[tenseDefinition.id];
  if (!conjugation) return null;

  const entries = Object.entries(conjugation);

  const handleToggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onToggle();
  };

  return (
    <View style={[styles.container, { borderBottomColor: colors.border }]}>
      <TouchableOpacity
        style={styles.header}
        onPress={handleToggle}
        activeOpacity={0.7}
      >
        <Text style={[styles.tenseName, { color: colors.text }]}>
          {tenseDefinition.label.en}{tenseDefinition.literary ? ' [Lit.]' : ''}
        </Text>
        <Ionicons
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={18}
          color={colors.textSecondary}
        />
      </TouchableOpacity>
      {expanded && (
        <View style={styles.grid}>
          {entries.map(([pronoun, form]) => (
            <View key={pronoun} style={[styles.gridRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.pronoun, { color: colors.textSecondary }]}>
                {pronoun}
              </Text>
              <Text style={[styles.form, { color: colors.text }]}>
                {form}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  tenseName: {
    fontSize: 15,
    fontWeight: '600',
  },
  grid: {
    paddingBottom: 8,
  },
  gridRow: {
    flexDirection: 'row',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  pronoun: {
    width: 100,
    fontSize: 14,
  },
  form: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
  },
});
