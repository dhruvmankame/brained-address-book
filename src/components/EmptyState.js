import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from './CustomButton';
import { colors } from '../constants/theme';
export default function EmptyState({ onAdd }) {
  return <View style={styles.wrap}>
    <View style={styles.icon}><Ionicons name="location-outline" size={38} color={colors.primary} /></View>
    <Text style={styles.title}>No addresses yet</Text>
    <Text style={styles.copy}>Add your first address to keep your important locations organized in one place.</Text>
    <CustomButton title="Add your first address" icon="add" onPress={onAdd} />
  </View>;
}
const styles = StyleSheet.create({ wrap: { alignItems: 'center', padding: 28, gap: 14, backgroundColor: colors.surface, borderRadius: 18, borderWidth: 1, borderColor: colors.border }, icon: { backgroundColor: colors.tint, width: 78, height: 78, borderRadius: 39, alignItems: 'center', justifyContent: 'center' }, title: { color: colors.ink, fontWeight: '700', fontSize: 20 }, copy: { color: colors.muted, textAlign: 'center', fontSize: 14, lineHeight: 22, maxWidth: 290, marginBottom: 8 } });
