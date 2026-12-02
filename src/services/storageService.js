import AsyncStorage from '@react-native-async-storage/async-storage';
import { EMPTY_ADDRESS, validateAddress } from '../utils/validation';
const KEY = '@brained-address-book/addresses-v1';
export async function loadAddresses() {
  const raw = await AsyncStorage.getItem(KEY);
  if (raw === null) return [];
  const items = JSON.parse(raw);
  if (!Array.isArray(items)) throw new Error('Invalid stored address collection');
  const ids = new Set();
  for (const item of items) {
    if (!item || typeof item.id !== 'string' || !item.id || ids.has(item.id) || Object.keys(EMPTY_ADDRESS).some(key => typeof item[key] !== 'string') || Object.keys(validateAddress(item)).length) throw new Error('Invalid saved address');
    ids.add(item.id);
  }
  return items;
}
export function persistAddresses(items) { return AsyncStorage.setItem(KEY, JSON.stringify(items)); }
