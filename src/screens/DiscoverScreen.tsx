import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ArrowUpRight, Camera, ChevronRight, Clock3, MapPin, Sparkles } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BrandMark } from '../components/BrandMark';
import { featuredPlaces } from '../data/demo';
import { colors, shadows } from '../theme';
import { LandmarkRecord } from '../types';

type Props = {
  entries: LandmarkRecord[];
  onScan: () => void;
  onOpenDemo: () => void;
  onOpenEntry: (entry: LandmarkRecord) => void;
  demoMode: boolean;
};

export function DiscoverScreen({ entries, onScan, onOpenDemo, onOpenEntry, demoMode }: Props) {
  const recent = entries[0];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <BrandMark />
        <View style={styles.locationPill}>
          <MapPin size={13} color={colors.forest} fill={colors.lime} />
          <Text style={styles.locationText}>EXPLORE ANYWHERE</Text>
        </View>
      </View>

      <View style={styles.titleBlock}>
        <Text style={styles.eyebrow}>YOUR POCKET CITY GUIDE</Text>
        <Text style={styles.title}>Point. Scan.{`\n`}Discover.</Text>
        <Text style={styles.subtitle}>Every place has a story. Tourdex helps you see the one standing right in front of you.</Text>
      </View>

      <Pressable style={styles.hero} onPress={onScan}>
        <LinearGradient colors={['#173F32', '#245D47']} style={StyleSheet.absoluteFill} />
        <View style={styles.sun} />
        <View style={[styles.building, { height: 92, left: 34, width: 54 }]} />
        <View style={[styles.building, { height: 68, left: 94, width: 78 }]} />
        <View style={[styles.building, { height: 112, right: 38, width: 68 }]} />
        <View style={styles.scanFrame}>
          <View style={[styles.corner, styles.tl]} />
          <View style={[styles.corner, styles.tr]} />
          <View style={[styles.corner, styles.bl]} />
          <View style={[styles.corner, styles.br]} />
          <View style={styles.targetDot} />
        </View>
        <View style={styles.heroCopy}>
          <View style={styles.livePill}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>{demoMode ? 'DEMO READY' : 'VISION READY'}</Text>
          </View>
          <Text style={styles.heroTitle}>Scan what you see</Text>
          <Text style={styles.heroText}>Frame a building, monument, or work of public art.</Text>
        </View>
        <View style={styles.cameraButton}>
          <Camera size={25} color={colors.ink} strokeWidth={2.5} />
        </View>
      </Pressable>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{recent ? 'Last discovery' : 'Try a field guide'}</Text>
        <Pressable onPress={recent ? () => onOpenEntry(recent) : onOpenDemo} style={styles.textButton}>
          <Text style={styles.textButtonLabel}>Open</Text>
          <ChevronRight size={15} color={colors.forest} />
        </Pressable>
      </View>

      <Pressable style={styles.discoveryCard} onPress={recent ? () => onOpenEntry(recent) : onOpenDemo}>
        <LinearGradient colors={recent ? ['#EAD6A0', '#D9B96D'] : ['#D6CFF5', '#9886E5']} style={styles.discoveryArt}>
          <View style={styles.archDome} />
          <View style={styles.archBody} />
          <View style={styles.numberTag}>
            <Text style={styles.numberText}>#{recent ? String(entries.length).padStart(3, '0') : '001'}</Text>
          </View>
        </LinearGradient>
        <View style={styles.discoveryCopy}>
          <View style={styles.rowBetween}>
            <View style={styles.categoryPill}>
              <Sparkles size={11} color={colors.forest} />
              <Text style={styles.categoryText}>{recent ? recent.era : 'DEMO ENTRY'}</Text>
            </View>
            <ArrowUpRight size={19} color={colors.ink} />
          </View>
          <Text style={styles.discoveryName}>{recent?.name ?? "Humayun's Tomb"}</Text>
          <View style={styles.metaRow}>
            <MapPin size={14} color={colors.muted} />
            <Text style={styles.metaText}>{recent ? `${recent.city}, ${recent.country}` : 'New Delhi, India'}</Text>
          </View>
          <View style={styles.metaRow}>
            <Clock3 size={14} color={colors.muted} />
            <Text style={styles.metaText}>3 min field note</Text>
          </View>
        </View>
      </Pressable>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>There’s more out there</Text>
        <Text style={styles.miniLabel}>FIELD NOTES</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featuredRow}>
        {featuredPlaces.map((place, index) => (
          <View key={place.number} style={[styles.featureCard, { backgroundColor: place.color }]}>
            <Text style={styles.featureNumber}>#{place.number}</Text>
            <View style={styles.miniMonument}>
              <View style={styles.miniMonumentTop} />
            </View>
            <Text style={styles.featureName}>{place.name}</Text>
            <Text style={styles.featureCity}>{place.city}</Text>
            <View style={[styles.featureDot, index === 1 && { backgroundColor: colors.lime }]} />
          </View>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 112 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  locationPill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 8, borderRadius: 99, backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line },
  locationText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.8, color: colors.forest },
  titleBlock: { paddingTop: 34, paddingBottom: 24 },
  eyebrow: { fontSize: 11, fontWeight: '800', letterSpacing: 1.7, color: colors.moss, marginBottom: 9 },
  title: { fontSize: 48, lineHeight: 48, letterSpacing: -2.4, fontWeight: '900', color: colors.ink },
  subtitle: { marginTop: 14, fontSize: 15, lineHeight: 22, color: colors.muted, maxWidth: 340 },
  hero: { height: 315, borderRadius: 30, overflow: 'hidden', padding: 22, justifyContent: 'flex-end', ...shadows.card },
  sun: { position: 'absolute', width: 112, height: 112, borderRadius: 56, backgroundColor: '#CDE95B', opacity: 0.18, top: 36, right: 52 },
  building: { position: 'absolute', bottom: 0, backgroundColor: '#102F26', opacity: 0.78, borderTopLeftRadius: 6, borderTopRightRadius: 6 },
  scanFrame: { position: 'absolute', top: 31, left: 44, right: 44, height: 150, alignItems: 'center', justifyContent: 'center' },
  corner: { position: 'absolute', width: 28, height: 28, borderColor: colors.lime },
  tl: { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 8 },
  tr: { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 8 },
  bl: { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 8 },
  br: { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 8 },
  targetDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.coral, borderWidth: 2, borderColor: colors.white },
  heroCopy: { paddingRight: 74 },
  livePill: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingHorizontal: 9, paddingVertical: 6, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 99, marginBottom: 10 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.lime },
  liveText: { color: colors.lime, fontSize: 9, fontWeight: '900', letterSpacing: 1.1 },
  heroTitle: { color: colors.white, fontSize: 24, fontWeight: '900', letterSpacing: -0.6 },
  heroText: { color: '#C7D4CE', fontSize: 13, lineHeight: 18, marginTop: 5 },
  cameraButton: { position: 'absolute', right: 21, bottom: 23, width: 54, height: 54, borderRadius: 19, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '2deg' }] },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 31, marginBottom: 13 },
  sectionTitle: { fontSize: 20, fontWeight: '900', letterSpacing: -0.5, color: colors.ink },
  textButton: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  textButtonLabel: { fontSize: 12, fontWeight: '800', color: colors.forest },
  discoveryCard: { minHeight: 190, flexDirection: 'row', borderRadius: 24, backgroundColor: colors.paper, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, ...shadows.card },
  discoveryArt: { width: '40%', alignItems: 'center', justifyContent: 'flex-end' },
  archDome: { width: 78, height: 46, borderTopLeftRadius: 50, borderTopRightRadius: 50, backgroundColor: colors.paper },
  archBody: { width: 104, height: 67, backgroundColor: colors.paper, borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  numberTag: { position: 'absolute', top: 12, left: 12, backgroundColor: colors.ink, borderRadius: 9, paddingHorizontal: 8, paddingVertical: 5 },
  numberText: { color: colors.lime, fontSize: 10, fontWeight: '900' },
  discoveryCopy: { flex: 1, padding: 17 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  categoryPill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.limeSoft, borderRadius: 99, paddingHorizontal: 7, paddingVertical: 5, maxWidth: 128 },
  categoryText: { fontSize: 8, fontWeight: '900', color: colors.forest, textTransform: 'uppercase', letterSpacing: 0.6 },
  discoveryName: { fontSize: 20, lineHeight: 23, fontWeight: '900', color: colors.ink, marginTop: 15, marginBottom: 12 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 5 },
  metaText: { fontSize: 11, color: colors.muted, flex: 1 },
  miniLabel: { fontSize: 9, fontWeight: '900', letterSpacing: 1.1, color: colors.muted },
  featuredRow: { gap: 12, paddingRight: 20 },
  featureCard: { width: 150, height: 190, borderRadius: 24, padding: 15, overflow: 'hidden' },
  featureNumber: { fontSize: 10, fontWeight: '900', color: 'rgba(23,33,27,0.6)' },
  miniMonument: { position: 'absolute', right: 18, bottom: 0, width: 58, height: 104, backgroundColor: 'rgba(255,255,255,0.55)', borderTopLeftRadius: 6, borderTopRightRadius: 6 },
  miniMonumentTop: { position: 'absolute', width: 42, height: 42, borderRadius: 21, left: 8, top: -21, backgroundColor: 'rgba(255,255,255,0.55)' },
  featureName: { marginTop: 84, fontSize: 19, fontWeight: '900', color: colors.ink },
  featureCity: { marginTop: 2, fontSize: 11, fontWeight: '600', color: 'rgba(23,33,27,0.65)' },
  featureDot: { position: 'absolute', width: 10, height: 10, borderRadius: 5, top: 15, right: 15, backgroundColor: colors.coral },
});
