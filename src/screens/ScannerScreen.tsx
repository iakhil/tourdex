import React, { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import * as Location from 'expo-location';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Info, LocateFixed, RotateCcw, ScanLine, Sparkles, Zap } from 'lucide-react-native';
import { analyzeLandmark, isDemoMode } from '../services/tourdexApi';
import { colors } from '../theme';
import { Coordinates, LandmarkRecord } from '../types';

type Props = { onClose: () => void; onResult: (record: LandmarkRecord) => void };

async function getCoordinates(): Promise<Coordinates | undefined> {
  try {
    let permission = await Location.getForegroundPermissionsAsync();
    if (!permission.granted && permission.canAskAgain) permission = await Location.requestForegroundPermissionsAsync();
    if (!permission.granted) return undefined;

    const cached = await Location.getLastKnownPositionAsync({ maxAge: 120_000, requiredAccuracy: 1000 });
    const location = cached ?? await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    return { latitude: location.coords.latitude, longitude: location.coords.longitude };
  } catch {
    return undefined;
  }
}

export function ScannerScreen({ onClose, onResult }: Props) {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [torch, setTorch] = useState(false);
  const [ready, setReady] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string>();

  const capture = async () => {
    if (!cameraRef.current || !ready || analyzing) return;
    setError(undefined);
    setAnalyzing(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const locationPromise = getCoordinates();
      const photo = await cameraRef.current.takePictureAsync({ base64: true, quality: 0.6, shutterSound: false });
      if (!photo?.base64) throw new Error('No image data was captured. Please try again.');
      const result = await analyzeLandmark({ imageBase64: photo.base64, imageUri: photo.uri, coordinates: await locationPromise });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onResult(result);
    } catch (caught) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setError(caught instanceof Error ? caught.message : 'Something interrupted the scan.');
      setAnalyzing(false);
    }
  };

  if (!permission) {
    return <View style={styles.permission}><ActivityIndicator color={colors.lime} /></View>;
  }

  if (!permission.granted) {
    return (
      <LinearGradient colors={[colors.forest, '#0D2921']} style={styles.permission}>
        <View style={styles.permissionIcon}><ScanLine size={35} color={colors.ink} /></View>
        <Text style={styles.permissionTitle}>Camera access, please</Text>
        <Text style={styles.permissionCopy}>Tourdex needs the camera to see the landmark in front of you. Photos are only sent when you tap scan.</Text>
        <Pressable style={styles.permissionButton} onPress={requestPermission}><Text style={styles.permissionButtonText}>Open camera</Text></Pressable>
        <Pressable style={styles.cancelButton} onPress={onClose}><Text style={styles.cancelText}>Not now</Text></Pressable>
      </LinearGradient>
    );
  }

  return (
    <View style={styles.screen}>
      <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing="back" enableTorch={torch} active={!analyzing} onCameraReady={() => setReady(true)} />
      <LinearGradient colors={['rgba(7,16,12,0.62)', 'transparent', 'transparent', 'rgba(7,16,12,0.88)']} locations={[0, 0.28, 0.58, 1]} style={StyleSheet.absoluteFill} />

      <View style={styles.topBar}>
        <Pressable style={styles.roundButton} onPress={onClose}><ArrowLeft size={22} color={colors.white} /></Pressable>
        <View style={styles.modePill}><View style={styles.modeDot} /><Text style={styles.modeText}>{isDemoMode ? 'DEMO SCAN' : 'LANDMARK SCAN'}</Text></View>
        <Pressable style={[styles.roundButton, torch && styles.roundButtonActive]} onPress={() => setTorch((value) => !value)}><Zap size={20} color={torch ? colors.ink : colors.white} fill={torch ? colors.ink : 'transparent'} /></Pressable>
      </View>

      <View style={styles.frame}>
        <View style={[styles.corner, styles.tl]} />
        <View style={[styles.corner, styles.tr]} />
        <View style={[styles.corner, styles.bl]} />
        <View style={[styles.corner, styles.br]} />
        <View style={styles.scanLine} />
        <View style={styles.centerTarget}><View style={styles.centerDot} /></View>
      </View>

      <View style={styles.hintPill}><LocateFixed size={14} color={colors.lime} /><Text style={styles.hintText}>Fit the whole structure inside the frame</Text></View>

      <View style={styles.controls}>
        {error ? <View style={styles.errorBox}><Info size={15} color={colors.coral} /><Text style={styles.errorText}>{error}</Text></View> : null}
        <Text style={styles.scanTitle}>{analyzing ? 'Reading its story…' : 'Ready to discover?'}</Text>
        <Text style={styles.scanCopy}>{analyzing ? 'Matching architecture, place, and history' : 'Hold steady, then tap the lens'}</Text>
        <View style={styles.captureRow}>
          <View style={styles.sideSpacer} />
          <Pressable style={[styles.captureOuter, (!ready || analyzing) && styles.captureDisabled]} onPress={capture} disabled={!ready || analyzing}>
            <View style={styles.captureInner}>{analyzing ? <ActivityIndicator color={colors.ink} /> : <Sparkles size={28} color={colors.ink} />}</View>
          </Pressable>
          <Pressable style={styles.minorButton} onPress={() => setError(undefined)}><RotateCcw size={19} color={colors.white} /></Pressable>
        </View>
        <Text style={styles.disclaimer}>AI identification can make mistakes. Check signs and local guidance.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.black },
  permission: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 34 },
  permissionIcon: { width: 74, height: 74, borderRadius: 25, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', marginBottom: 23, transform: [{ rotate: '-3deg' }] },
  permissionTitle: { color: colors.white, fontSize: 27, fontWeight: '900', letterSpacing: -0.8, textAlign: 'center' },
  permissionCopy: { color: '#B8C8C0', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 10, maxWidth: 330 },
  permissionButton: { marginTop: 26, backgroundColor: colors.lime, borderRadius: 17, paddingHorizontal: 25, paddingVertical: 15 },
  permissionButtonText: { color: colors.ink, fontSize: 14, fontWeight: '900' },
  cancelButton: { marginTop: 15, padding: 10 },
  cancelText: { color: '#B8C8C0', fontSize: 13, fontWeight: '700' },
  topBar: { position: 'absolute', top: 56, left: 18, right: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  roundButton: { width: 46, height: 46, borderRadius: 16, backgroundColor: 'rgba(10,25,19,0.58)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  roundButtonActive: { backgroundColor: colors.lime, borderColor: colors.lime },
  modePill: { flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: 'rgba(10,25,19,0.66)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)', borderRadius: 99, paddingHorizontal: 12, paddingVertical: 9 },
  modeDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.lime },
  modeText: { color: colors.white, fontSize: 10, fontWeight: '900', letterSpacing: 1.1 },
  frame: { position: 'absolute', top: '20%', left: 33, right: 33, height: '39%', alignItems: 'center', justifyContent: 'center' },
  corner: { position: 'absolute', width: 48, height: 48, borderColor: colors.lime },
  tl: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 13 },
  tr: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 13 },
  bl: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 13 },
  br: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 13 },
  scanLine: { position: 'absolute', left: 14, right: 14, top: '51%', height: 1, backgroundColor: 'rgba(221,244,91,0.65)', shadowColor: colors.lime, shadowOpacity: 1, shadowRadius: 8 },
  centerTarget: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.7)', alignItems: 'center', justifyContent: 'center' },
  centerDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.coral },
  hintPill: { position: 'absolute', top: '62%', alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 99, backgroundColor: 'rgba(10,25,19,0.68)' },
  hintText: { color: colors.white, fontSize: 10, fontWeight: '700' },
  controls: { position: 'absolute', left: 22, right: 22, bottom: 28, alignItems: 'center' },
  errorBox: { width: '100%', flexDirection: 'row', gap: 7, alignItems: 'center', paddingHorizontal: 12, paddingVertical: 9, borderRadius: 13, backgroundColor: 'rgba(30,17,14,0.86)', marginBottom: 10 },
  errorText: { color: '#FFD8CF', fontSize: 11, flex: 1 },
  scanTitle: { color: colors.white, fontSize: 23, fontWeight: '900', letterSpacing: -0.5 },
  scanCopy: { color: '#BBC8C1', fontSize: 12, marginTop: 4 },
  captureRow: { width: '100%', marginTop: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sideSpacer: { width: 48 },
  captureOuter: { width: 82, height: 82, borderRadius: 41, borderWidth: 3, borderColor: colors.white, padding: 6, alignItems: 'center', justifyContent: 'center' },
  captureInner: { width: 63, height: 63, borderRadius: 32, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' },
  captureDisabled: { opacity: 0.62 },
  minorButton: { width: 48, height: 48, borderRadius: 17, backgroundColor: 'rgba(10,25,19,0.62)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.16)' },
  disclaimer: { color: '#8EA098', fontSize: 9, textAlign: 'center', marginTop: 12 },
});
