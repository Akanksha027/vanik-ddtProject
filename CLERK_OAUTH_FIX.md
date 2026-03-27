# 🔧 Clerk React Native OAuth Fix

## Problem Analysis

The error `window.dispatchEvent is not a function` occurs because:
1. Clerk's `@clerk/clerk-expo` SDK tries to use browser APIs
2. React Native doesn't have `window` object
3. OAuth redirect flow isn't properly configured

## Solution Options

### Option 1: Use Clerk with Proper Configuration (Recommended)

**Steps to fix:**

1. **Update app.json with proper deep linking:**
   - Already done ✅
   - Scheme: `exp+vanik://`

2. **Configure Clerk Dashboard:**
   - Go to: https://dashboard.clerk.com
   - Select your app
   - Navigate to: Authentication → Social Connections → Google
   - Enable Google OAuth
   - Add redirect URLs:
     ```
     exp+vanik://localhost/sso-callback
     exp://localhost:8081/--/sso-callback
     ```

3. **Test on physical device or Expo Go:**
   - OAuth works better on real devices
   - Emulator may have issues with web browser redirects

### Option 2: Alternative - Direct Google OAuth (If Clerk continues failing)

If Clerk's React Native support remains problematic, we can switch to:
- Direct `expo-auth-session` with Google
- Simpler but less features than Clerk

## Current Status

✅ Clerk SDK installed  
✅ Polyfills added  
✅ Deep linking configured  
⚠️ OAuth redirect needs testing  

## Next Steps to Test

1. **Make sure Google OAuth is enabled in Clerk dashboard**
2. **Run on physical device** (not emulator if possible)**
3. **Click "Sign in with Google"**
4. **Should open Chrome Custom Tab / Safari**
5. **After authentication, redirects back to app**

## If Still Failing

Run this command to see detailed logs:
```bash
npx expo start --clear
```

Then share the complete error output.

## Reference Links

- Clerk React Native docs: https://clerk.com/docs/references/react-native/overview
- Expo Auth Session: https://docs.expo.dev/guides/authentication/#providing-a-redirecturi
- OAuth Deep Linking: https://docs.expo.dev/guides/linking/
