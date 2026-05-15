import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { Ionicons } from '@expo/vector-icons';

interface ExitSessionModalProps {
  visible: boolean;
  onStay: () => void;
  onLeave: () => void;
}

export function ExitSessionModal({ visible, onStay, onLeave }: ExitSessionModalProps) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="warning-outline" size={32} color={colors.warning} style={{ marginBottom: 12 }} />
          <Text style={[typography.h3, { color: colors.text, textAlign: 'center', marginBottom: 8 }]}>
            {t('session.exitTitle')}
          </Text>
          <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center', marginBottom: 20 }]}>
            {t('session.exitMessage')}
          </Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}
              onPress={onStay}
              activeOpacity={0.7}
            >
              <Text style={[typography.bodyBold, { color: colors.text }]}>
                {t('session.stay')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.error + '15' }]}
              onPress={onLeave}
              activeOpacity={0.7}
            >
              <Text style={[typography.bodyBold, { color: colors.error }]}>
                {t('session.leave')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 32,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 16,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
});
