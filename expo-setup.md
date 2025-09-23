# Expo Alternative Setup

## Install Expo CLI
```bash
npm install -g @expo/cli
```

## Create Expo App
```bash
npx create-expo-app CityStopMobile --template blank-typescript
cd CityStopMobile
```

## Build APK without Android Studio
```bash
# Build for Android
expo build:android

# Or use EAS Build (newer method)
npm install -g @expo/eas-cli
eas build --platform android
```

## Advantages:
- No Android Studio required
- Cloud-based building
- Easy deployment to app stores
- Over-the-air updates
- Simpler development workflow
