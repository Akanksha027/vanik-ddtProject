// config/clerk.ts
import { ClerkOptions } from '@clerk/clerk-expo';

export const clerkConfig: ClerkOptions = {
  publishableKey: process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY || 'pk_test_ZmFjdHVhbC1raXdpLTIuY2xlcmsuYWNjb3VudHMuZGV2JA',
};

export const CLERK_SECRET_KEY = process.env.CLERK_SECRET_KEY || 'sk_test_PyWlZSCWXlYoGyfAUsaRBccKvghd0T63i1Yq9hfS51';

// Token cache configuration for 30-day expiration (in milliseconds)
export const TOKEN_CACHE_DURATION = 30 * 24 * 60 * 60 * 1000; // 30 days
