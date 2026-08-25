import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BookOpen, ChevronRight, Landmark, MapPin, Search, Sparkles } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BrandMark } from '../components/BrandMark';
import { colors, shadows } from '../theme';
import { LandmarkRecord } from '../types';

type Props = { entries: LandmarkRecord[]; onScan: () => void; onOpenEntry: (entry: LandmarkRecord) => void };

export function CollectionScreen({ entries, onScan, onOpenEntry }: Props) {
  const [filter, setFilter] = useState<'all' | 'recent' | 'confident'>('all');
  const visible = useMemo(() => {
    if (filter === 'recent') return entries.slice(0, 5);
    if (filter === 'confident') return entries.filter((entry) => entry.confidence >= 0.85);
    return entries;
  }, [entries, filter]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <BrandMark />
        <View style={styles.searchButton}><Search size={19} color={colors.ink} /></View>
      </View>
      <Text style={styles.kicker}>YOUR DISCOVERIES</Text>
      <Text style={styles.title}>My Tourdex</Text>
      <Text style={styles.subtitle}>{entries.length} {entries.length === 1 ? 'place' : 'places'} collected. A city becomes yours one story at a time.</Text>

      <View style={styles.progressCard}>
        <LinearGradient colors={[colors.forest, '#285E49']} style={StyleSheet.absoluteFill} />
        <View>
          <Text style={styles.progressLabel}>FIELD PROGRESS</Text>
          <Text style={styles.progressNumber}>{String(entries.length).padStart(2, '0')}</Text>
          <Text style={styles.progressCopy}>unique entries</Text>
        </View>
        <View style={styles.progressIcon}><BookOpen size={29} color={colors.ink} /></View>
        <View style={styles.progressLine}><View style={[styles.progressFill, { width: `${Math.min(100, entries.length * 10)}%` }]} /></View>
      </View>

      <View style={styles.filters}>
        {(['all', 'recent', 'confident'] as const).map((item) => (
          <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, filter === item && styles.filterActive]}>
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item === 'confident' ? 'High match' : item[0].toUpperCase() + item.slice(1)}</Text>
          </Pressable>
        ))}
      </View>

      {visible.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}><Landmark size={32} color={colors.forest} /></View>
          <Text style={styles.emptyTitle}>{entries.length ? 'No matches here yet' : 'Your field guide is empty'}</Text>
          <Text style={styles.emptyCopy}>{entries.length ? 'Try another filter.' : 'Point Tourdex at your first monument and start collecting the world around you.'}</Text>
          {!entries.length && <Pressable style={styles.emptyButton} onPress={onScan}><Sparkles size={17} color={colors.ink} /><Text style={styles.emptyButtonText}>Make first scan</Text></Pressable>}
        </View>
      ) : (
        <View style={styles.list}>
          {visible.map((entry, index) => (
            <Pressable key={entry.id} style={styles.card} onPress={() => onOpenEntry(entry)}>
              <LinearGradient colors={index % 2 ? ['#D8D0F6', '#A896E9'] : ['#F2D79F', '#D5A75D']} style={styles.art}>
                <View style={styles.dome} />
                <View style={styles.block} />
                <Text style={styles.cardNumber}>#{String(entries.length - index).padStart(3, '0')}</Text>
              </LinearGradient>
              <View style={styles.cardCopy}>
                <Text style={styles.cardCategory}>{entry.category}</Text>
                <Text style={styles.cardTitle} numberOfLines={2}>{entry.name}</Text>
                <View style={styles.cardLocation}><MapPin size={13} color={colors.muted} /><Text style={styles.cardLocationText}>{entry.city}, {entry.country}</Text></View>
                <View style={styles.matchRow}><View style={styles.matchDot} /><Text style={styles.matchText}>{Math.round(entry.confidence * 100)}% match</Text></View>
              </View>
              <ChevronRight size={19} color={colors.muted} />
            </Pressable>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 112 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  searchButton: { width: 40, height: 40, borderRadius: 14, backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' },
  kicker: { marginTop: 35, fontSize: 11, fontWeight: '900', letterSpacing: 1.7, color: colors.moss },
  title: { marginTop: 6, fontSize: 44, lineHeight: 49, letterSpacing: -2, fontWeight: '900', color: colors.ink },
  subtitle: { marginTop: 8, fontSize: 14, lineHeight: 21, color: colors.muted, maxWidth: 340 },
  progressCard: { marginTop: 24, height: 160, borderRadius: 26, overflow: 'hidden', padding: 20, ...shadows.card },
  progressLabel: { fontSize: 9, color: colors.lime, fontWeight: '900', letterSpacing: 1.4 },
  progressNumber: { color: colors.white, fontSize: 52, lineHeight: 57, fontWeight: '900', letterSpacing: -2 },
  progressCopy: { color: '#BED0C7', fontSize: 12 },
  progressIcon: { position: 'absolute', right: 21, top: 21, width: 54, height: 54, borderRadius: 18, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '4deg' }] },
  progressLine: { position: 'absolute', left: 20, right: 20, bottom: 19, height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.16)', overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 4, backgroundColor: colors.lime },
  filters: { flexDirection: 'row', gap: 8, marginTop: 24, marginBottom: 18 },
  filter: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 99, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.paper },
  filterActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  filterText: { fontSize: 11, fontWeight: '800', color: colors.muted },
  filterTextActive: { color: colors.lime },
  empty: { marginTop: 12, alignItems: 'center', borderRadius: 28, borderWidth: 1, borderStyle: 'dashed', borderColor: '#C8C9BA', backgroundColor: 'rgba(255,255,255,0.42)', paddingHorizontal: 32, paddingVertical: 43 },
  emptyIcon: { width: 66, height: 66, borderRadius: 22, backgroundColor: colors.limeSoft, alignItems: 'center', justifyContent: 'center', marginBottom: 17, transform: [{ rotate: '-3deg' }] },
  emptyTitle: { fontSize: 20, fontWeight: '900', color: colors.ink, textAlign: 'center' },
  emptyCopy: { fontSize: 13, lineHeight: 20, color: colors.muted, textAlign: 'center', marginTop: 8 },
  emptyButton: { flexDirection: 'row', gap: 7, alignItems: 'center', marginTop: 21, backgroundColor: colors.lime, borderRadius: 15, paddingHorizontal: 18, paddingVertical: 13 },
  emptyButtonText: { fontSize: 13, fontWeight: '900', color: colors.ink },
  list: { gap: 12 },
  card: { minHeight: 142, flexDirection: 'row', alignItems: 'center', paddingRight: 14, borderRadius: 23, backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line, overflow: 'hidden', ...shadows.card },
  art: { alignSelf: 'stretch', width: 112, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden' },
  dome: { width: 58, height: 38, borderTopLeftRadius: 35, borderTopRightRadius: 35, backgroundColor: 'rgba(255,255,255,0.75)' },
  block: { width: 78, height: 49, backgroundColor: 'rgba(255,255,255,0.75)' },
  cardNumber: { position: 'absolute', top: 11, left: 11, fontSize: 9, fontWeight: '900', color: colors.ink },
  cardCopy: { flex: 1, padding: 15 },
  cardCategory: { fontSize: 9, fontWeight: '900', letterSpacing: 0.8, color: colors.moss, textTransform: 'uppercase' },
  cardTitle: { fontSize: 18, lineHeight: 21, fontWeight: '900', color: colors.ink, marginTop: 5 },
  cardLocation: { flexDirection: 'row', gap: 4, alignItems: 'center', marginTop: 8 },
  cardLocationText: { fontSize: 11, color: colors.muted, flex: 1 },
  matchRow: { flexDirection: 'row', gap: 5, alignItems: 'center', marginTop: 7 },
  matchDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.moss },
  matchText: { fontSize: 10, fontWeight: '700', color: colors.muted },
});
