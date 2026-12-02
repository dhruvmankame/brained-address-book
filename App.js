import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import { hydrateAddresses } from './src/redux/addressSlice';
import { loadAddresses, persistAddresses } from './src/services/storageService';
import AppNavigator from './src/navigation/AppNavigator';
import { colors } from './src/constants/theme';
export default function App() {
  const [ready, setReady] = useState(false);
  const [warning, setWarning] = useState('');
  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};
    let queue = Promise.resolve();
    async function initialize() {
      try {
        const items = await loadAddresses();
        if (!active) return;
        store.dispatch(hydrateAddresses(items));
        let previous = store.getState().addresses.items;
        unsubscribe = store.subscribe(() => {
          const next = store.getState().addresses.items;
          if (next === previous) return;
          previous = next;
          // Serialize writes so a slower older write cannot replace newer data.
          queue = queue.then(() => persistAddresses(next)).then(() => {
            if (active) setWarning('');
          }).catch(() => {
            if (active) setWarning('Could not save addresses locally. Changes may be lost on restart.');
          });
        });
      } catch {
        // Do not overwrite unreadable existing data with an empty collection.
        if (active) setWarning('Local data could not be loaded. Changes are temporary for this session.');
      } finally { if (active) setReady(true); }
    }
    initialize();
    return () => { active = false; unsubscribe(); };
  }, []);
  return <Provider store={store}><SafeAreaProvider><View style={styles.root}>
    <StatusBar style="dark" />
    {ready ? <>
      {warning ? <SafeAreaView edges={['top']} style={styles.warning}><Text accessibilityRole="alert" style={styles.warningText}>{warning}</Text></SafeAreaView> : null}
      <AppNavigator />
    </> : <SafeAreaView style={styles.loading}><ActivityIndicator size="large" color={colors.primary} /><Text style={styles.loadingText}>Opening address book…</Text></SafeAreaView>}
  </View></SafeAreaProvider></Provider>;
}
const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: colors.bg }, loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }, loadingText: { color: colors.muted }, warning: { backgroundColor: colors.warningTint }, warningText: { color: colors.warning, padding: 12, fontSize: 13 } });
