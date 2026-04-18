import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Pressable } from 'react-native';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { Flag } from './Flag';
import { Ionicons } from '@expo/vector-icons';

interface Option {
  id: string;
  code: 'es' | 'fr' | 'en' | 'de';
  label: string;
}

interface LanguageDropdownProps {
  options: Option[];
  selected: string;
  onSelect: (id: string) => void;
  label?: string;
}

export function LanguageDropdown({ options, selected, onSelect, label }: LanguageDropdownProps) {
  const { colors } = useTheme();
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.id === selected)!;

  return (
    <>
      <View style={styles.labeledTrigger}>
        {label && <Text style={[styles.label, { color: colors.textMuted }]}>{label}</Text>}
        <TouchableOpacity
          style={[styles.trigger, { borderColor: colors.border }]}
          onPress={() => setOpen(true)}
          activeOpacity={0.7}
        >
          <Flag code={current.code} size={16} />
          <Ionicons name="chevron-down" size={12} color={colors.textMuted} />
        </TouchableOpacity>
      </View>

      <Modal visible={open} transparent animationType="fade">
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={[styles.dropdown, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {options.map((opt, i) => {
              const isActive = selected === opt.id;
              return (
                <TouchableOpacity
                  key={opt.id}
                  style={[
                    styles.item,
                    isActive && { backgroundColor: colors.primaryLight },
                    i < options.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                  ]}
                  onPress={() => {
                    onSelect(opt.id);
                    setOpen(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Flag code={opt.code} size={16} />
                  <Text style={[typography.caption, { color: colors.text, flex: 1 }]}>{opt.label}</Text>
                  {isActive && <Ionicons name="checkmark" size={16} color={colors.primary} />}
                </TouchableOpacity>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  labeledTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderRadius: 6,
    borderWidth: 1,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 50,
    paddingRight: 16,
  },
  dropdown: {
    borderRadius: 10,
    borderWidth: 1,
    overflow: 'hidden',
    minWidth: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
});
