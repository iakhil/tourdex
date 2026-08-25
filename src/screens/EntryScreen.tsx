import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ArrowLeft, BookOpen, Check, Clock3, Eye, Landmark, MapPin, Plus, ShieldCheck, Sparkles } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, shadows } from '../theme';
import { LandmarkRecord } from '../types';

type Props = { entry: LandmarkRecord; saved: boolean; onBack: () => void; onToggleSave: () => void };

export function EntryScreen({ entry, saved, onBack, onToggleSave }: Props) {
  const confidence = Math.max(0, Math.min(100, Math.round(entry.confidence * 100)));
  const number = String(Math.abs(entry.name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)) % 999).padStart(3, '0');

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          {entry.imageUri ? <Image source={{ uri: entry.imageUri }} style={StyleSheet.absoluteFill} resizeMode="cover" /> : (
            <LinearGradient colors={['#B9A9ED', '#6E5AB8']} style={StyleSheet.absoluteFill}>
              <View style={styles.placeholderSun} />
              <View style={styles.placeholderDome} />
              <View style={styles.placeholderBuilding} />
            </LinearGradient>
          )}
          <LinearGradient colors={['rgba(7,14,11,0.55)', 'transparent', 'rgba(7,14,11,0.82)']} style={StyleSheet.absoluteFill} />
          <View style={styles.topBar}>
            <Pressable style={styles.topButton} onPress={onBack}><ArrowLeft size={22} color={colors.white} /></Pressable>
            <View style={styles.entryNumber}><Text style={styles.entryNumberText}>ENTRY #{number}</Text></View>
            <Pressable style={[styles.topButton, saved && styles.savedTopButton]} onPress={onToggleSave}>{saved ? <Check size={21} color={colors.ink} /> : <Plus size={22} color={colors.white} />}</Pressable>
          </View>
          <View style={styles.heroBottom}>
            <View style={styles.matchPill}><ShieldCheck size={14} color={colors.lime} /><Text style={styles.matchText}>{confidence}% visual match</Text></View>
            {entry.isDemo && <View style={styles.demoPill}><Text style={styles.demoText}>DEMO</Text></View>}
          </View>
        </View>

        <View style={styles.sheet}>
          <View style={styles.categoryRow}>
            <Text style={styles.category}>{entry.category}</Text>
            <Text style={styles.year}>{entry.built}</Text>
          </View>
          <Text style={styles.name}>{entry.name}</Text>
          {!!entry.localName && <Text style={styles.localName}>{entry.localName}</Text>}
          <View style={styles.locationRow}><MapPin size={15} color={colors.moss} /><Text style={styles.location}>{entry.city}, {entry.country}</Text></View>

          <View style={styles.quickFacts}>
            <View style={styles.quickFact}><Clock3 size={18} color={colors.forest} /><Text style={styles.quickValue}>{entry.built}</Text><Text style={styles.quickLabel}>BUILT</Text></View>
            <View style={styles.divider} />
            <View style={styles.quickFact}><Landmark size={18} color={colors.forest} /><Text style={styles.quickValue} numberOfLines={1}>{entry.era}</Text><Text style={styles.quickLabel}>ERA</Text></View>
            <View style={styles.divider} />
            <View style={styles.quickFact}><BookOpen size={18} color={colors.forest} /><Text style={styles.quickValue}>3 min</Text><Text style={styles.quickLabel}>READ</Text></View>
          </View>

          <Text style={styles.lede}>{entry.summary}</Text>

          <View style={styles.sectionHeading}><View style={styles.sectionIcon}><BookOpen size={18} color={colors.ink} /></View><View><Text style={styles.sectionKicker}>THE FIELD NOTE</Text><Text style={styles.sectionTitle}>The story behind it</Text></View></View>
          <Text style={styles.body}>{entry.story}</Text>

          <View style={styles.spotCard}>
            <View style={styles.sectionHeading}><View style={[styles.sectionIcon, { backgroundColor: colors.coral }]}><Eye size={18} color={colors.white} /></View><View><Text style={styles.sectionKicker}>LOOK CLOSER</Text><Text style={styles.sectionTitle}>Details to spot</Text></View></View>
            <View style={styles.tags}>{entry.architecture.map((item) => <View style={styles.tag} key={item}><View style={styles.tagDot} /><Text style={styles.tagText}>{item}</Text></View>)}</View>
          </View>

          <View style={styles.sectionHeading}><View style={[styles.sectionIcon, { backgroundColor: colors.lavender }]}><Sparkles size={18} color={colors.white} /></View><View><Text style={styles.sectionKicker}>DID YOU KNOW?</Text><Text style={styles.sectionTitle}>Pocket-sized facts</Text></View></View>
          <View style={styles.factList}>
            {entry.funFacts.map((fact, index) => (
              <View style={styles.fact} key={`${index}-${fact}`}><Text style={styles.factNumber}>{String(index + 1).padStart(2, '0')}</Text><Text style={styles.factText}>{fact}</Text></View>
            ))}
          </View>

          <View style={styles.tipCard}>
            <Text style={styles.tipLabel}>LOCAL LENS</Text>
            <Text style={styles.tipTitle}>Make the visit count</Text>
            <Text style={styles.tipText}>{entry.visitingTip}</Text>
          </View>

          <Pressable style={[styles.saveButton, saved && styles.saveButtonSaved]} onPress={onToggleSave}>
            {saved ? <Check size={20} color={colors.lime} /> : <Plus size={20} color={colors.ink} />}
            <Text style={[styles.saveButtonText, saved && styles.saveButtonTextSaved]}>{saved ? 'Saved to my Tourdex' : 'Add to my Tourdex'}</Text>
          </Pressable>
          <Text style={styles.caution}>Tourdex uses AI to identify places. Treat details as a starting point and verify important information locally.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingBottom: 30 },
  hero: { height: 390, backgroundColor: colors.forest, overflow: 'hidden' },
  placeholderSun: { position: 'absolute', width: 180, height: 180, borderRadius: 90, top: 75, right: 29, backgroundColor: 'rgba(221,244,91,0.28)' },
  placeholderDome: { position: 'absolute', width: 180, height: 100, borderTopLeftRadius: 100, borderTopRightRadius: 100, bottom: 89, alignSelf: 'center', backgroundColor: '#F2EEDF' },
  placeholderBuilding: { position: 'absolute', width: 245, height: 115, bottom: 0, alignSelf: 'center', backgroundColor: '#F2EEDF' },
  topBar: { position: 'absolute', top: 56, left: 18, right: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  topButton: { width: 45, height: 45, borderRadius: 16, backgroundColor: 'rgba(8,20,15,0.52)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  savedTopButton: { backgroundColor: colors.lime, borderColor: colors.lime },
  entryNumber: { backgroundColor: 'rgba(8,20,15,0.56)', borderRadius: 99, paddingHorizontal: 13, paddingVertical: 9 },
  entryNumberText: { color: colors.white, fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  heroBottom: { position: 'absolute', left: 20, right: 20, bottom: 28, flexDirection: 'row', alignItems: 'center', gap: 8 },
  matchPill: { flexDirection: 'row', gap: 6, alignItems: 'center', backgroundColor: 'rgba(10,28,21,0.77)', paddingHorizontal: 11, paddingVertical: 8, borderRadius: 99 },
  matchText: { color: colors.white, fontSize: 10, fontWeight: '800' },
  demoPill: { paddingHorizontal: 9, paddingVertical: 8, borderRadius: 99, backgroundColor: colors.coral },
  demoText: { fontSize: 9, fontWeight: '900', color: colors.white, letterSpacing: 0.8 },
  sheet: { marginTop: -17, borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: colors.cream, paddingHorizontal: 21, paddingTop: 27 },
  categoryRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  category: { color: colors.moss, fontSize: 10, fontWeight: '900', letterSpacing: 1.1, textTransform: 'uppercase', flex: 1 },
  year: { color: colors.ink, fontSize: 10, fontWeight: '900', backgroundColor: colors.limeSoft, borderRadius: 99, paddingHorizontal: 9, paddingVertical: 6 },
  name: { marginTop: 8, fontSize: 41, lineHeight: 43, fontWeight: '900', letterSpacing: -1.7, color: colors.ink },
  localName: { marginTop: 4, fontSize: 16, color: colors.muted },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10 },
  location: { fontSize: 13, fontWeight: '700', color: colors.moss },
  quickFacts: { height: 102, marginTop: 24, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line, borderRadius: 22, ...shadows.card },
  quickFact: { flex: 1, alignItems: 'center', gap: 4, paddingHorizontal: 6 },
  quickValue: { maxWidth: '100%', fontSize: 12, fontWeight: '900', color: colors.ink },
  quickLabel: { fontSize: 8, fontWeight: '800', letterSpacing: 1, color: colors.muted },
  divider: { width: 1, height: 50, backgroundColor: colors.line },
  lede: { fontSize: 19, lineHeight: 29, fontWeight: '600', letterSpacing: -0.25, color: colors.ink, marginTop: 27 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 34, marginBottom: 15 },
  sectionIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-2deg' }] },
  sectionKicker: { fontSize: 8, fontWeight: '900', letterSpacing: 1.3, color: colors.moss },
  sectionTitle: { fontSize: 20, fontWeight: '900', letterSpacing: -0.5, color: colors.ink, marginTop: 2 },
  body: { fontSize: 15, lineHeight: 24, color: '#46514B' },
  spotCard: { marginTop: 30, paddingHorizontal: 18, paddingBottom: 20, borderRadius: 24, backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 11, paddingVertical: 9, borderRadius: 99, backgroundColor: colors.cream, borderWidth: 1, borderColor: colors.line },
  tagDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.coral },
  tagText: { fontSize: 11, fontWeight: '800', color: colors.ink },
  factList: { gap: 9 },
  fact: { flexDirection: 'row', gap: 13, alignItems: 'flex-start', padding: 15, borderRadius: 18, backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line },
  factNumber: { fontSize: 11, fontWeight: '900', color: colors.lavender, paddingTop: 2 },
  factText: { flex: 1, fontSize: 13, lineHeight: 20, color: '#46514B' },
  tipCard: { marginTop: 29, backgroundColor: colors.forest, borderRadius: 24, padding: 20, overflow: 'hidden' },
  tipLabel: { fontSize: 9, fontWeight: '900', letterSpacing: 1.4, color: colors.lime },
  tipTitle: { fontSize: 20, fontWeight: '900', color: colors.white, marginTop: 6 },
  tipText: { fontSize: 13, lineHeight: 20, color: '#C6D4CD', marginTop: 8 },
  saveButton: { marginTop: 25, height: 58, borderRadius: 19, backgroundColor: colors.lime, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' },
  saveButtonSaved: { backgroundColor: colors.ink },
  saveButtonText: { fontSize: 14, fontWeight: '900', color: colors.ink },
  saveButtonTextSaved: { color: colors.lime },
  caution: { marginTop: 14, paddingHorizontal: 12, fontSize: 9, lineHeight: 14, textAlign: 'center', color: colors.muted },
});
