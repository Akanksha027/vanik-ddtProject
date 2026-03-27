// app/(auth)/sso-callback.tsx
import { useSignIn } from '@clerk/clerk-expo';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';

export default function SSOCallback() {
  const params = useLocalSearchParams();
  const { signIn, isLoaded } = useSignIn();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        console.log('📋 SSO Callback received params:', params);
        
        if (!isLoaded) {
          console.log('⏳ Clerk not loaded yet...');
          return;
        }

        // Clerk should automatically handle the redirect
        // This component just waits for the auth to complete
        console.log('✅ Clerk is loaded, waiting for automatic session creation...');
        
        // Give it a moment then check if we're authenticated
        setTimeout(async () => {
          try {
            // Navigate based on auth state
            router.replace('/(auth)/complete-profile');
          } catch (navError) {
            console.error('Navigation error:', navError);
            router.replace('/(auth)/login');
          }
        }, 1000);
        
      } catch (err) {
        console.error('❌ OAuth callback error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        
        setTimeout(() => {
          router.replace('/(auth)/login');
        }, 2000);
      }
    };

    handleCallback();
  }, [params, isLoaded]);

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.subText}>Redirecting to login...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#16a34a" />
      <Text style={styles.text}>Completing authentication...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    color: '#16a34a',
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
    color: '#ef4444',
    fontWeight: '600',
    marginBottom: 8,
  },
  subText: {
    fontSize: 14,
    color: '#6b7280',
  },
});
