import React from 'react';
import { View, StyleSheet } from 'react-native';

interface FlagProps {
  code: 'es' | 'fr' | 'en' | 'de';
  size?: number;
}

export function Flag({ code, size = 20 }: FlagProps) {
  const h = size;
  const w = Math.round(size * 1.5);
  const band = h / 3;

  if (code === 'es') {
    return (
      <View style={[styles.flag, { width: w, height: h, borderRadius: 3 }]}>
        <View style={{ height: band, backgroundColor: '#c60b1e', width: '100%' }} />
        <View style={{ height: band, backgroundColor: '#ffc400', width: '100%' }} />
        <View style={{ height: band, backgroundColor: '#c60b1e', width: '100%' }} />
      </View>
    );
  }

  if (code === 'fr') {
    const stripe = w / 3;
    return (
      <View style={[styles.flag, { width: w, height: h, borderRadius: 3, flexDirection: 'row' }]}>
        <View style={{ width: stripe, height: '100%', backgroundColor: '#002395' }} />
        <View style={{ width: stripe, height: '100%', backgroundColor: '#ffffff' }} />
        <View style={{ width: stripe, height: '100%', backgroundColor: '#ed2939' }} />
      </View>
    );
  }

  if (code === 'de') {
    return (
      <View style={[styles.flag, { width: w, height: h, borderRadius: 3 }]}>
        <View style={{ height: band, backgroundColor: '#000000', width: '100%' }} />
        <View style={{ height: band, backgroundColor: '#dd0000', width: '100%' }} />
        <View style={{ height: band, backgroundColor: '#ffcc00', width: '100%' }} />
      </View>
    );
  }

  // UK / English
  return (
    <View style={[styles.flag, { width: w, height: h, borderRadius: 3, backgroundColor: '#012169' }]}>
      {/* Simplified Union Jack: white cross + red cross */}
      <View style={{ position: 'absolute', top: 0, bottom: 0, left: w / 2 - 1.5, width: 3, backgroundColor: '#ffffff' }} />
      <View style={{ position: 'absolute', left: 0, right: 0, top: h / 2 - 1.5, height: 3, backgroundColor: '#ffffff' }} />
      <View style={{ position: 'absolute', top: 0, bottom: 0, left: w / 2 - 0.75, width: 1.5, backgroundColor: '#c8102e' }} />
      <View style={{ position: 'absolute', left: 0, right: 0, top: h / 2 - 0.75, height: 1.5, backgroundColor: '#c8102e' }} />
    </View>
  );
}

const styles = StyleSheet.create({
  flag: {
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,0.15)',
  },
});
