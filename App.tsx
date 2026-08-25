import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { BottomNav } from './src/components/BottomNav';
import { demoEntry } from './src/data/demo';
import { CollectionScreen } from './src/screens/CollectionScreen';
import { DiscoverScreen } from './src/screens/DiscoverScreen';
import { EntryScreen } from './src/screens/EntryScreen';
import { ScannerScreen } from './src/screens/ScannerScreen';
import { loadCollection, saveCollection } from './src/services/collection';
import { isDemoMode } from './src/services/tourdexApi';
import { colors } from './src/theme';
import { LandmarkRecord, Screen, Tab } from './src/types';

function TourdexApp() {
  const [screen, setScreen] = useState<Screen>('main');
  const [tab, setTab] = useState<Tab>('discover');
  const [selected, setSelected] = useState<LandmarkRecord>();
  const [entries, setEntries] = useState<LandmarkRecord[]>([]);

  useEffect(() => {
    loadCollection().then(setEntries);
  }, []);

  const selectedSaved = useMemo(
    () => !!selected && entries.some((entry) => entry.id === selected.id),
    [entries, selected],
  );

  const openEntry = (entry: LandmarkRecord) => {
    setSelected(entry);
    setScreen('entry');
  };

  const toggleSelected = () => {
    if (!selected) return;
    setEntries((current) => {
      const exists = current.some((entry) => entry.id === selected.id);
      const next = exists ? current.filter((entry) => entry.id !== selected.id) : [selected, ...current];
      saveCollection(next).catch(() => undefined);
      return next;
    });
  };

  if (screen === 'scan') {
    return (
      <>
        <StatusBar style="light" />
        <ScannerScreen onClose={() => setScreen('main')} onResult={openEntry} />
      </>
    );
  }

  if (screen === 'entry' && selected) {
    return (
      <>
        <StatusBar style="light" />
        <EntryScreen entry={selected} saved={selectedSaved} onBack={() => setScreen('main')} onToggleSave={toggleSelected} />
      </>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <View style={styles.main}>
        {tab === 'discover' ? (
          <DiscoverScreen
            entries={entries}
            demoMode={isDemoMode}
            onScan={() => setScreen('scan')}
            onOpenDemo={() => openEntry(demoEntry)}
            onOpenEntry={openEntry}
          />
        ) : (
          <CollectionScreen entries={entries} onScan={() => setScreen('scan')} onOpenEntry={openEntry} />
        )}
        <BottomNav active={tab} onChange={setTab} onScan={() => setScreen('scan')} />
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return <SafeAreaProvider><TourdexApp /></SafeAreaProvider>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  main: { flex: 1 },
});
