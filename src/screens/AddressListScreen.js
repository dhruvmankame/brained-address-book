import React, { useState } from 'react';
import { View, Text, FlatList, Modal, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import AddressCard from '../components/AddressCard';
import EmptyState from '../components/EmptyState';
import CustomButton from '../components/CustomButton';
import { deleteAddress } from '../redux/addressSlice';
import { colors } from '../constants/theme';
export default function AddressListScreen({ navigation, onLogout }) {
  const items = useSelector(state => state.addresses.items);
  const dispatch = useDispatch();
  const [pendingDelete, setPendingDelete] = useState(null);
  const add = () => navigation.navigate('AddressForm');
  const confirmDelete = () => {
    if (pendingDelete) dispatch(deleteAddress(pendingDelete.id));
    setPendingDelete(null);
  };
  return <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.safe}>
    <View style={styles.page}>
      <FlatList data={items} keyExtractor={item => item.id} contentContainerStyle={styles.list}
        ListHeaderComponent={<View style={styles.header}>
          <View style={styles.topRow}><Text style={styles.eyebrow}>YOUR COLLECTION</Text>
            <Pressable accessibilityRole="button" onPress={onLogout} style={styles.logout}><Ionicons name="log-out-outline" size={19} color={colors.primary} /><Text style={styles.logoutText}>Sign out</Text></Pressable>
          </View>
          <Text style={styles.title}>My addresses</Text>
          <Text style={styles.subtitle}> {items.length} saved {items.length === 1 ? 'address' : 'addresses'}</Text>
        </View>}
        ListEmptyComponent={<EmptyState onAdd={add} />}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => <AddressCard item={item} onEdit={() => navigation.navigate('AddressForm', { id: item.id })} onDelete={() => setPendingDelete(item)} />}
      />
      {items.length > 0 ? <View style={styles.bottom}><CustomButton title="Add new address" icon="add" onPress={add} /></View> : null}
    </View>
    <Modal visible={pendingDelete !== null} transparent animationType="fade" onRequestClose={() => setPendingDelete(null)}>
      <View style={styles.overlay}><View style={styles.dialog} accessibilityViewIsModal>
        <View style={styles.dangerIcon}><Ionicons name="trash-outline" size={25} color={colors.danger} /></View>
        <Text style={styles.dialogTitle}>Delete address?</Text>
        <Text style={styles.dialogText}>Remove the saved address in {pendingDelete?.city}? This action cannot be undone.</Text>
        <View style={styles.dialogActions}>
          <CustomButton title="Cancel" variant="secondary" style={{ flex: 1 }} onPress={() => setPendingDelete(null)} />
          <CustomButton title="Delete" variant="danger" style={{ flex: 1 }} onPress={confirmDelete} />
        </View>
      </View></View>
    </Modal>
  </SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.bg }, page: { flex: 1, width: '100%', maxWidth: 660, alignSelf: 'center' }, list: { padding: 20, paddingBottom: 24, flexGrow: 1 }, header: { gap: 8, marginBottom: 24 }, topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, eyebrow: { color: colors.primary, letterSpacing: 1.6, fontSize: 12, fontWeight: '700' }, logout: { flexDirection: 'row', alignItems: 'center', gap: 5, minHeight: 44 }, logoutText: { color: colors.primary, fontWeight: '600' }, title: { color: colors.ink, fontSize: 31, fontWeight: '800' }, subtitle: { color: colors.muted, fontSize: 15 }, bottom: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bg }, overlay: { flex: 1, backgroundColor: 'rgba(15, 35, 49, 0.48)', justifyContent: 'center', alignItems: 'center', padding: 24 }, dialog: { width: '100%', maxWidth: 380, backgroundColor: colors.surface, padding: 24, borderRadius: 18, gap: 14 }, dangerIcon: { width: 48, height: 48, borderRadius: 14, backgroundColor: colors.dangerTint, alignItems: 'center', justifyContent: 'center' }, dialogTitle: { color: colors.ink, fontSize: 21, fontWeight: '700' }, dialogText: { color: colors.muted, fontSize: 15, lineHeight: 23 }, dialogActions: { flexDirection: 'row', gap: 10, marginTop: 4 } });
