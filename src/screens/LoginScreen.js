import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { colors } from '../constants/theme';
import { digitsOnly, validateLogin } from '../utils/validation';
export default function LoginScreen({ onVerified }) {
  const [number, setNumber] = useState('');
  const [sum, setSum] = useState('');
  const [errors, setErrors] = useState({});
  function submit() {
    const next = validateLogin(number, sum);
    setErrors(next);
    if (Object.keys(next).length === 0) onVerified();
  }
  return <SafeAreaView style={styles.safe}>
    <KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          <View style={styles.brand}><Ionicons name="book-outline" color="#FFFFFF" size={32} /></View>
          <Text style={styles.eyebrow}>ADDRESS BOOK</Text>
          <Text style={styles.title}>Your places, organized.</Text>
          <Text style={styles.subtitle}>Complete a quick number check to open your address book.</Text>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Welcome</Text>
            <InputField label="Four-digit number" required placeholder="e.g. 1234" value={number} error={errors.number} keyboardType="number-pad" inputMode="numeric" maxLength={4} onChangeText={value => { setNumber(digitsOnly(value, 4)); setErrors({}); }} />
            <InputField label="Sum of digits" required placeholder="Enter the total" value={sum} error={errors.sum} keyboardType="number-pad" inputMode="numeric" onChangeText={value => { setSum(digitsOnly(value, 12)); setErrors({}); }} onSubmitEditing={submit} />
            <View style={styles.hint}><Ionicons name="information-circle-outline" size={19} color={colors.primary} /><Text style={styles.hintText}>Example: 1 + 2 + 3 + 4 = 10</Text></View>
            <CustomButton title="Verify & continue" icon="arrow-forward" onPress={submit} />
          </View>
          <Text style={styles.footer}>Demo verification · No account required</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.bg }, scroll: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }, content: { width: '100%', maxWidth: 430, gap: 12 }, brand: { width: 64, height: 64, borderRadius: 18, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 6 }, eyebrow: { color: colors.primary, letterSpacing: 2, fontSize: 12, fontWeight: '700' }, title: { color: colors.ink, fontSize: 32, fontWeight: '800', lineHeight: 39 }, subtitle: { color: colors.muted, fontSize: 15, lineHeight: 23 }, panel: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, padding: 20, borderRadius: 19, gap: 18, marginTop: 12 }, panelTitle: { color: colors.ink, fontSize: 21, fontWeight: '700' }, hint: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.tint, padding: 11, borderRadius: 9 }, hintText: { flex: 1, color: colors.primaryDark, fontSize: 13 }, footer: { color: colors.muted, fontSize: 12, textAlign: 'center', marginTop: 8 } });
