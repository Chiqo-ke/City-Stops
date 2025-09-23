# CityStop Android App Setup Guide

This guide will help you convert your CityStop Next.js web app into a native Android APK that works offline.

## Prerequisites

1. **Node.js** (v18 or higher)
2. **Android Studio** with Android SDK
3. **Java Development Kit (JDK)** 11 or higher

## Step 1: Install Dependencies

```bash
cd "c:\Users\nyaga\3D Objects\CityStop\frontend\City-Stops"
npm install
```

## Step 2: Build the Web App

```bash
npm run build
```

## Step 3: Initialize Capacitor

```bash
npm run cap:init
```

When prompted:
- App name: `CityStop`
- App ID: `com.citystop.app`
- Web asset directory: `out`

## Step 4: Add Android Platform

```bash
npm run cap:add:android
```

## Step 5: Sync and Build

```bash
npm run cap:build:android
```

## Step 6: Open in Android Studio

```bash
npm run cap:open:android
```

This will open Android Studio where you can:
1. Build the APK
2. Test on emulator
3. Install on physical device
4. Generate signed APK for distribution

## Features Included

### ✅ Progressive Web App (PWA)
- Installable on any device
- Works offline with service worker
- App-like experience

### ✅ Native Android App
- Real APK file
- Can be distributed via Google Play Store
- Access to native device features
- Offline data storage

### ✅ Offline Functionality
- Service worker caches app resources
- Local storage for user data
- Network status detection
- Automatic cache management

## Offline Storage Hooks

Use these hooks in your components for offline functionality:

```tsx
import { useOfflineStorage, useOfflineCache } from '@/hooks/useOfflineStorage';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';

function MyComponent() {
  const [userData, setUserData] = useOfflineStorage('user_data', {});
  const { getCachedData, setCachedData } = useOfflineCache();
  const { isOnline, connectionType } = useNetworkStatus();

  // Your component logic here
}
```

## Troubleshooting

### Android Studio Issues
- Ensure Android SDK is properly installed
- Check that ANDROID_HOME environment variable is set
- Verify Java JDK version compatibility

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Next.js cache: `rm -rf .next`
- Rebuild: `npm run build`

### APK Installation
- Enable "Unknown Sources" on Android device
- Use `adb install app-debug.apk` for command-line installation

## App Icons

Replace the placeholder icon files with your actual app icons:
- `/public/icon-192x192.png` - 192x192 pixels
- `/public/icon-512x512.png` - 512x512 pixels

Use tools like [RealFaviconGenerator](https://realfavicongenerator.net/) to create proper icons.

## Distribution

### Google Play Store
1. Generate signed APK in Android Studio
2. Create Google Play Console account
3. Upload APK and complete store listing
4. Submit for review

### Direct Distribution
1. Build APK in Android Studio
2. Share APK file directly
3. Users need to enable "Unknown Sources"

## Next Steps

1. Test the app thoroughly on different devices
2. Add push notifications if needed
3. Implement app updates mechanism
4. Add analytics and crash reporting
5. Optimize for different screen sizes
