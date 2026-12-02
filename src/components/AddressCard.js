import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';
export default function AddressCard({ item, onEdit, onDelete }) {
  return <View style={styles.card}>
    <View style={styles.top}>
      <View style={styles.icon}><Ionicons name="location-outline" size={23} color={colors.primary} /></View>
      <View style={styles.info}>
        <Text style={styles.title}>{item.city}, {item.state}</Text>
        <Text style={styles.line}>{item.address}</Text>
        {item.landmark ? <Text style={styles.muted}>Landmark: {item.landmark}</Text> : null}
        <Text style={styles.line}>{item.pincode} · {item.country}</Text>
      </View>
    </View>
    <View style={styles.actions}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Edit address in ${item.city}`} onPress={onEdit} style={({ pressed }) => [styles.action, pressed && { opacity: 0.65 }]}>
        <Ionicons name="create-outline" color={colors.primary} size={18} /><Text style={styles.edit}>Edit</Text>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={`Delete address in ${item.city}`} onPress={onDelete} style={({ pressed }) => [styles.action, pressed && { opacity: 0.65 }]}>
        <Ionicons name="trash-outline" color={colors.danger} size={18} /><Text style={styles.delete}>Delete</Text>
      </Pressable>
    </View>
  </View>;
}
const styles = StyleSheet.create({ card: { backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 16, gap: 13 }, top: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 }, icon: { width: 43, height: 43, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.tint }, info: { flex: 1, minWidth: 0, gap: 4 }, title: { color: colors.ink, fontSize: 17, fontWeight: '700' }, line: { color: colors.ink, fontSize: 14, lineHeight: 21 }, muted: { color: colors.muted, fontSize: 13, lineHeight: 20 }, actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 18, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 4 }, action: { flexDirection: 'row', alignItems: 'center', minHeight: 44, gap: 6, paddingHorizontal: 6 }, edit: { color: colors.primary, fontWeight: '600' }, delete: { color: colors.danger, fontWeight: '600' } });
