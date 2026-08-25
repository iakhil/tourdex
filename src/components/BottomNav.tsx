import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BookOpen, Compass, ScanLine } from 'lucide-react-native';
import { colors, shadows } from '../theme';
import { Tab } from '../types';

type Props = {
  active: Tab;
  onChange: (tab: Tab) => void;
  onScan: () => void;
};

export function BottomNav({ active, onChange, onScan }: Props) {
  return (
    <View style={styles.shell}>
      <Pressable style={styles.item} onPress={() => onChange('discover')}>
        <Compass size={22} color={active === 'discover' ? colors.forest : colors.muted} strokeWidth={2.4} />
        <Text style={[styles.label, active === 'discover' && styles.labelActive]}>Discover</Text>
      </Pressable>

      <Pressable style={styles.scan} onPress={onScan} accessibilityLabel="Scan a landmark">
        <ScanLine size={27} color={colors.ink} strokeWidth={2.8} />
      </Pressable>

      <Pressable style={styles.item} onPress={() => onChange('collection')}>
        <BookOpen size={22} color={active === 'collection' ? colors.forest : colors.muted} strokeWidth={2.4} />
        <Text style={[styles.label, active === 'collection' && styles.labelActive]}>Tourdex</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 12,
    height: 74,
    borderRadius: 26,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    ...shadows.card,
  },
  item: { width: 92, alignItems: 'center', gap: 4, paddingVertical: 10 },
  label: { fontSize: 11, fontWeight: '700', color: colors.muted },
  labelActive: { color: colors.forest },
  scan: {
    width: 58,
    height: 58,
    marginTop: -36,
    borderRadius: 20,
    backgroundColor: colors.lime,
    borderWidth: 5,
    borderColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-2deg' }],
  },
});
