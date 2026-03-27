# 🧪 Testing Clerk OAuth - Step by Step

## ⚠️ Important: The Current Situation

**Problem:** Clerk is trying to use browser APIs (`window.dispatchEvent`) that don't exist in React Native.

**What we've done:**
- ✅ Added polyfills
- ✅ Configured deep linking  
- ✅ Updated sso-callback handler
- ✅ Added error handling

**Next:** Test if it works with proper configuration

---

## 📋 Pre-Test Checklist

### 1. Verify Clerk Dashboard Configuration

Go to https://dashboard.clerk.com and check:

✅ **Google OAuth Enabled:**
   - Authentication → Social Connections → Google
   - Toggle must be ON

✅ **Redirect URLs Configured:**
   - Add these URLs in Clerk dashboard:
     ```
     exp+vanik://localhost/sso-callback
     exp://localhost:8081/--/sso-callback
     http://localhost:8081/--/sso-callback
     ```

✅ **Development Instance:**
   - Make sure you're using development keys (not production)
   - You should see "Development" badge in dashboard

---

### 2. Update .env File

Create or update `.env` in project root:

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_ZmFjdHVhbC1raXdpLTIuY2xlcmsuYWNjb3VudHMuZGV2JA
CLERK_SECRET_KEY=sk_test_PyWlZSCWXlYoGyfAUsaRBccKvghd0T63i1Yq9hfS51
```

---

### 3. Clear Cache and Restart

```bash
# Stop current server (Ctrl+C)

# Clear all caches
npx expo start --clear

# Or completely reset
rm -rf node_modules/.cache
npx expo start --clear
```

---

## 🧪 Test Scenarios

### Test 1: Physical Device (Recommended)

**Why:** OAuth works best on real devices

**Steps:**
1. Install **Expo Go** app on your phone (iOS/Android)
2. Run `npx expo start`
3. Scan QR code with Expo Go
4. Click "Sign in with Google"
5. Should open Chrome Custom Tab (Android) or Safari (iOS)
6. Sign in with Google
7. Should redirect back to app

**Expected Result:** ✅ Opens browser → Auth → Redirects back

---

### Test 2: Android Emulator

**Steps:**
1. Run `npx expo start --android`
2. Wait for emulator to load
3. Click "Sign in with Google"

**Possible Issues:**
- ❌ Emulator may not have Chrome installed
- ❌ May fail to open browser
- ❌ Redirect may not work

**Workaround:** Use physical device instead

---

### Test 3: iOS Simulator (Mac only)

**Steps:**
1. Run `npx expo start --ios`
2. Click "Sign in with Google"

**Expected:** Opens Safari → Auth → Redirects back

---

## 🎯 What Should Happen

### Success Flow:
```
1. Click "Sign in with Google" button
   ↓
2. Opens external browser (Chrome/Safari)
   ↓
3. Google login page appears
   ↓
4. User chooses account
   ↓
5. Browser redirects to: exp+vanik://localhost/sso-callback
   ↓
6. App opens automatically
   ↓
7. SSO callback component handles completion
   ↓
8. Redirects to complete-profile page
   ↓
9. SUCCESS! ✅
```

### Current Error Flow (if still failing):
```
1. Click button
   ↓
2. Error: "window.dispatchEvent is not a function"
   ↓
3. Shows alert: "OAuth Configuration Required"
```

---

## 🔍 Debug Steps If Still Failing

### Step 1: Check Logs

After clicking "Sign in with Google", look for these logs:

**Good signs:**
```
✅ LOG  🔍 Starting Google Sign-In with WebBrowser...
✅ LOG  ✅ Clerk auth initiated: [object Object]
```

**Bad signs:**
```
❌ ERROR  ❌ Google Sign-In Error: [ReferenceError: Property 'CustomEvent' doesn't exist]
❌ ERROR  ❌ Google Sign-In Error: [TypeError: window.dispatchEvent is not a function]
```

### Step 2: Enable Verbose Logging

Add this to the top of `app/(auth)/login.tsx`:

```javascript
// Enable verbose logging
global.__DEV__ = true;
```

### Step 3: Check Clerk Version

Run:
```bash
npm list @clerk/clerk-expo
```

Should show: `@clerk/clerk-expo@2.19.31`

If not, reinstall:
```bash
npm install --legacy-peer-deps
```

---

## 🚀 Alternative Solution (If Clerk Still Fails)

If after all this, Clerk OAuth still doesn't work in React Native, we have two options:

### Option A: Direct Google OAuth (expo-auth-session)

Replace Clerk's OAuth with direct Google Sign-In:

```javascript
import * as Google from 'expo-auth-session/providers/google';

const [request, response, promptAsync] = Google.useAuthRequest({
  clientId: YOUR_GOOGLE_CLIENT_ID,
  redirectUri: 'exp+vanik://localhost/sso-callback',
});

await promptAsync();
```

**Pros:** 
- Works reliably in React Native
- Simpler flow

**Cons:**
- Need to set up Google Cloud Console
- Less features than Clerk

---

### Option B: Keep Firebase Phone Auth + Add Google

Keep existing Firebase infrastructure but add Google as alternative:

```javascript
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';

const provider = new GoogleAuthProvider();
const result = await signInWithCredential(auth, credential);
```

---

## 📞 Next Steps

1. **Try the tests above** (especially on physical device)
2. **Share the complete console output** after clicking button
3. **Let me know which scenario works/fails**

Based on results, I'll either:
- ✅ Fix the specific issue if found
- 🔄 Switch to direct expo-auth-session if Clerk proves incompatible

---

## 🎯 Quick Test Command

Run this and share output:

```bash
npx expo start --clear --android
```

Then click "Sign in with Google" and copy ALL the logs here.

---

**Good luck! Let me know what happens!** 🤞
