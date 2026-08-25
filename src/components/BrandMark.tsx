import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScanLine } from 'lucide-react-native';
import { colors } from '../theme';

export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <View style={styles.row}>
      <View style={[styles.icon, inverted && styles.iconInverted]}>
        <ScanLine size={18} strokeWidth={2.8} color={inverted ? colors.ink : colors.lime} />
      </View>
      <Text style={[styles.word, inverted && styles.wordInverted]}>TOURDEX</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  icon: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: colors.forest,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-4deg' }],
  },
  iconInverted: { backgroundColor: colors.lime },
  word: { fontSize: 18, fontWeight: '900', letterSpacing: 1.7, color: colors.ink },
  wordInverted: { color: colors.white },
});
