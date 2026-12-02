import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';
export default function CustomButton({ title, onPress, icon, variant = 'primary', disabled = false, style }) {
  const primary = variant === 'primary';
  const danger = variant === 'danger';
  const foreground = primary || danger ? '#FFFFFF' : colors.primary;
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled}
      onPress={onPress} style={({ pressed }) => [styles.base, primary ? styles.primary : danger ? styles.danger : styles.secondary, style, (pressed || disabled) && { opacity: disabled ? 0.5 : 0.78 }]}>
      {icon ? <Ionicons name={icon} size={19} color={foreground} /> : null}
      <Text style={[styles.label, { color: foreground }]}>{title}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  base: { minHeight: 48, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  primary: { backgroundColor: colors.primary }, danger: { backgroundColor: colors.danger },
  secondary: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  label: { fontWeight: '700', fontSize: 15, textAlign: 'center' },
});
