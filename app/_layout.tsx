// app/_layout.tsx
import '../utils/polyfills'; // Must be first - polyfills for Clerk
import { Slot } from 'expo-router';
import { ClerkProvider } from '@clerk/clerk-expo';
import { clerkConfig } from '../config/clerk';
import * as SecureStore from 'expo-secure-store';
import { AuthProvider } from '../context/AuthContext';

// Custom token cache for Expo
const tokenCache = {
  async getToken(key: string) {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (err) {
      console.error('Error getting token from cache:', err);
      return null;
    }
  },
  async saveToken(key: string, value: string) {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (err) {
      console.error('Error saving token to cache:', err);
    }
  },
};

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={clerkConfig.publishableKey} tokenCache={tokenCache}>
      <AuthProvider>
        <Slot />
      </AuthProvider>
    </ClerkProvider>
  );
}
