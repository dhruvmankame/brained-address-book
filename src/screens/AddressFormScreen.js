import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { addAddress, updateAddress } from '../redux/addressSlice';
import { EMPTY_ADDRESS, normalizeAddress, validateAddress, digitsOnly } from '../utils/validation';
import { colors } from '../constants/theme';
export default function AddressFormScreen({ route, navigation }) {
  const id = route.params?.id;
  const existing = useSelector(state => state.addresses.items.find(item => item.id === id));
  const dispatch = useDispatch();
  const [values, setValues] = useState(() => existing ? normalizeAddress(existing) : { ...EMPTY_ADDRESS });
  const [errors, setErrors] = useState({});
  function change(key, value) {
    setValues(previous => ({ ...previous, [key]: value }));
    setErrors(previous => { const next = { ...previous }; delete next[key]; return next; });
  }
  function save() {
    const next = validateAddress(values);
    setErrors(next);
    if (Object.keys(next).length) return;
    if (id) dispatch(updateAddress({ id, values }));
    else dispatch(addAddress(values));
    navigation.goBack();
  }
  if (id && !existing) return <SafeAreaView style={styles.safe}><View style={styles.missing}><Text style={styles.subtitle}>This address no longer exists.</Text><CustomButton title="Go back" onPress={() => navigation.goBack()} /></View></SafeAreaView>;
  return <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.safe}>
    <KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
        <View style={styles.page}>
          <Text style={styles.title}>{id ? 'Update your address' : 'Save a new place'}</Text>
          <Text style={styles.subtitle}>Fields marked with * are required.</Text>
          <View style={styles.panel}>
            <InputField label="Address" required multiline maxLength={70} count={`${values.address.length}/70`} placeholder="House, street and area" value={values.address} error={errors.address} onChangeText={v => change('address', v)} />
            <InputField label="Landmark (optional)" maxLength={100} placeholder="Nearby landmark" value={values.landmark} error={errors.landmark} onChangeText={v => change('landmark', v)} />
            <InputField label="Pincode" required maxLength={6} keyboardType="number-pad" inputMode="numeric" placeholder="Six-digit pincode" value={values.pincode} error={errors.pincode} onChangeText={v => change('pincode', digitsOnly(v, 6))} />
            <InputField label="City" required autoCapitalize="words" placeholder="Enter city" value={values.city} error={errors.city} onChangeText={v => change('city', v)} />
            <InputField label="State" required autoCapitalize="words" placeholder="Enter state" value={values.state} error={errors.state} onChangeText={v => change('state', v)} />
            <InputField label="Country" required autoCapitalize="words" placeholder="Enter country" value={values.country} error={errors.country} onChangeText={v => change('country', v)} />
            {Object.keys(errors).length ? <Text style={styles.error} accessibilityRole="alert">Please correct the highlighted fields.</Text> : null}
            <CustomButton title={id ? 'Save changes' : 'Save address'} icon="checkmark" onPress={save} />
            <CustomButton title="Cancel" variant="secondary" onPress={() => navigation.goBack()} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.bg }, scroll: { padding: 20, alignItems: 'center' }, page: { width: '100%', maxWidth: 600, gap: 9 }, title: { color: colors.ink, fontSize: 26, fontWeight: '800' }, subtitle: { color: colors.muted, fontSize: 14, lineHeight: 21 }, panel: { marginTop: 10, backgroundColor: colors.surface, padding: 19, borderRadius: 17, borderWidth: 1, borderColor: colors.border, gap: 18 }, error: { color: colors.danger, fontSize: 13 }, missing: { padding: 24, gap: 20 } });
