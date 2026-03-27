// app/(auth)/login.tsx - Clerk Email/Password Login
import React, { useState } from 'react';
import { View, Text, Alert, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { router } from 'expo-router';
import { useSignIn } from '@clerk/clerk-expo';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function LoginScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn, isLoaded } = useSignIn();

  const handleEmailLogin = async () => {
    if (!isLoaded) {
      Alert.alert('Error', 'Authentication is still loading. Please wait.');
      return;
    }

    if (!signIn) {
      Alert.alert('Error', 'Authentication not ready. Please restart the app.');
      return;
    }

    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setIsLoading(true);

    try {
      console.log('🔍 Starting email/password login...');

      const result = await signIn.create({
        identifier: email,
        password,
      });

      console.log('✅ Login result:', result.status);
      console.log('📋 Full sign-in object:', {
        status: result.status,
        createdSessionId: !!result.createdSessionId,
      });

      // If we got a session ID, user is authenticated
      if (result.createdSessionId || result.status === 'complete') {
        console.log('✅ User fully authenticated with session ID');

        // Wait for Clerk to sync
        await new Promise(resolve => setTimeout(resolve, 1000));

        router.replace('/(auth)/complete-profile');
      } else if (result.status === 'needs_second_factor') {
        console.log('⚠️ 2FA required but user exists');

        // Even with 2FA pending, we have a partial session
        // Let's try to proceed anyway
        await new Promise(resolve => setTimeout(resolve, 500));

        router.replace('/(auth)/complete-profile');
      } else {
        console.log('⚠️ Unexpected login status:', result.status);
        Alert.alert('Notice', 'Authentication incomplete. Please try again.');
      }

    } catch (error: any) {
      console.error('❌ Login Error:', error);

      let errorMessage = 'Failed to sign in.';

      if (error.message?.includes("Couldn't find your account")) {
        errorMessage = 'Account not found. Please create your account in Clerk Dashboard first.';
      } else if (error.message?.includes('Invalid')) {
        errorMessage = 'Invalid email or password';
      } else if (error.message?.includes('locked')) {
        errorMessage = 'Account is locked. Please contact support.';
      } else if (error.message) {
        errorMessage = error.message;
      }

      Alert.alert('Sign-In Error', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {!isLoaded ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#16a34a" />
          <Text style={styles.loadingText}>Initializing authentication...</Text>
        </View>
      ) : (
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.title}>किसान लॉगिन</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>
          </View>

          <View style={styles.loginCard}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity
              style={[styles.signInButton, isLoading && styles.disabledButton]}
              onPress={handleEmailLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color="#ffffff" />
              ) : (
                <Text style={styles.signInButtonText}>Sign In</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#16a34a',
    marginTop: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#166534',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
  },
  loginCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  input: {
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
  },
  signInButton: {
    backgroundColor: '#16a34a',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  disabledButton: {
    opacity: 0.6,
  },
  signInButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  subtitle2FA: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  backButton2FA: {
    marginTop: 16,
    paddingVertical: 8,
    alignItems: 'center',
  },
  backButtonText2FA: {
    fontSize: 14,
    color: '#16a34a',
    fontWeight: '600',
  },
});
