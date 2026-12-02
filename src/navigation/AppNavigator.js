import React, { useState } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import AddressListScreen from '../screens/AddressListScreen';
import AddressFormScreen from '../screens/AddressFormScreen';
import { colors } from '../constants/theme';
const Stack = createNativeStackNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: colors.bg, card: colors.surface, text: colors.ink, primary: colors.primary, border: colors.border } };
export default function AppNavigator() {
  const [verified, setVerified] = useState(false);
  return <NavigationContainer theme={theme}>
    <Stack.Navigator screenOptions={{ headerTintColor: colors.primary, headerTitleStyle: { color: colors.ink, fontWeight: '700' }, headerShadowVisible: false, contentStyle: { backgroundColor: colors.bg } }}>
      {verified ? <Stack.Group navigationKey="verified">
        <Stack.Screen name="AddressList" options={{ title: 'Address Book' }}>{props => <AddressListScreen {...props} onLogout={() => setVerified(false)} />}</Stack.Screen>
        <Stack.Screen name="AddressForm" component={AddressFormScreen} options={({ route }) => ({ title: route.params?.id ? 'Edit address' : 'Add address' })} />
      </Stack.Group> : <Stack.Group navigationKey="guest">
        <Stack.Screen name="Login" options={{ headerShown: false }}>{props => <LoginScreen {...props} onVerified={() => setVerified(true)} />}</Stack.Screen>
      </Stack.Group>}
    </Stack.Navigator>
  </NavigationContainer>;
}
