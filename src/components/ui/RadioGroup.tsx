import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';

interface RadioOption {
  label: string;
  value: string;
}

interface RadioGroupProps {
  options: RadioOption[];
  selected: string | null;
  onSelect: (value: string) => void;
  disabled?: boolean;
  correctAnswer?: string;
  showResult?: boolean;
}

export function RadioGroup({
  options,
  selected,
  onSelect,
  disabled = false,
  correctAnswer,
  showResult = false,
}: RadioGroupProps) {
  const { colors } = useTheme();

  function getOptionStyle(value: string) {
    if (showResult && correctAnswer) {
      if (value === correctAnswer) {
        return { backgroundColor: colors.successLight, borderColor: colors.success };
      }
      if (value === selected && value !== correctAnswer) {
        return { backgroundColor: colors.errorLight, borderColor: colors.error };
      }
    }
    if (value === selected) {
      return { backgroundColor: colors.primaryLight, borderColor: colors.primary };
    }
    return { backgroundColor: colors.surface, borderColor: colors.border };
  }

  return (
    <View style={styles.container}>
      {options.map((option) => (
        <TouchableOpacity
          key={option.value}
          style={[styles.option, getOptionStyle(option.value)]}
          onPress={() => onSelect(option.value)}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Text style={[typography.body, { color: colors.text }]}>{option.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  option: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1.5,
  },
});
