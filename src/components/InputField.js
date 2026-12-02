import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors } from '../constants/theme';
export default function InputField({ label, required, error, count, multiline, style, ...inputProps }) {
  return (
    <View style={[styles.group, style]}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}{required ? <Text style={styles.star}> *</Text> : null}</Text>
        {count != null ? <Text style={styles.count}>{count}</Text> : null}
      </View>
      <TextInput {...inputProps} accessibilityLabel={label} multiline={multiline}
        placeholderTextColor={colors.muted}
        style={[styles.input, multiline && styles.multiline, error && styles.invalid]} />
      {error ? <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>{error}</Text> : null}
    </View>
  );
}
const styles = StyleSheet.create({
  group: { gap: 7 }, labelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: { color: colors.ink, fontWeight: '600', fontSize: 14 }, star: { color: colors.danger },
  count: { color: colors.muted, fontSize: 12 }, input: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 11, minHeight: 48, paddingHorizontal: 14, paddingVertical: 12, color: colors.ink, fontSize: 16 },
  multiline: { minHeight: 96, textAlignVertical: 'top' }, invalid: { borderColor: colors.danger }, error: { color: colors.danger, fontSize: 12 },
});
