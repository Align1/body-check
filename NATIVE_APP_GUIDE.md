# Converting BodyCheck to Native Mobile App

This guide explains how to convert your React web application into native mobile apps using Capacitor.

## Overview

Capacitor allows you to wrap your existing React web app in a native container, making it available on app stores while preserving all functionality.

## Current Setup

Your BodyCheck app has been configured with:
- Capacitor configuration file
- Android native project
- Proper build pipeline

## Build Process

### 1. Build for Android

```bash
# Build the web app
npm run build

# Sync to native project
npx cap sync

# Open Android Studio project
npx cap open android
```

Then use Android Studio to build the APK or AAB file for Google Play Store.

### 2. Build for iOS (requires Mac)

```bash
# Add iOS platform
npx cap add ios

# Build the web app
npm run build

# Sync to native projects
npx cap sync

# Open Xcode project
npx cap open ios
```

Then use Xcode to build for App Store.

## Platform-Specific Considerations

### Android Setup
- Requires Android Studio
- Need Java JDK 17 or higher
- Android SDK with API level 30+

### iOS Setup (Mac required)
- Requires Xcode
- Apple Developer account for App Store
- iOS 13.0+ minimum target

## Optimizations for Native Apps

### 1. Add Native Features

Install additional Capacitor plugins:
```bash
npm install @capacitor/device
npm install @capacitor/filesystem
npm install @capacitor/geolocation
npm install @capacitor/share
npm install @capacitor/toast
```

### 2. Update Capacitor Config

Update `capacitor.config.ts` with platform-specific settings:
```typescript
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.bodycheck.app',
  appName: 'BodyCheck',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: "#F8FBFE",
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    }
  }
};

export default config;
```

### 3. Add App Icons and Splash Screens

Create `resources` directory and add:
- `icon.png` (1024x1024)
- `splash.png` (2732x2732)

Then use Capacitor's asset generator:
```bash
npm install @capacitor/assets
npx capacitor-assets generate --ios --android
```

## Testing on Device

### Android
```bash
# Sync changes
npx cap sync android

# Install on connected device
npx cap run android
```

### iOS
```bash
# Sync changes
npx cap sync ios

# Install on connected device
npx cap run ios
```

## Publishing to App Stores

### Google Play Store
1. Generate signed APK/AAB
2. Create developer account ($25 one-time fee)
3. Prepare store listing materials
4. Submit for review

### Apple App Store
1. Generate IPA
2. Create developer account ($99/year)
3. Prepare store listing materials
4. Submit for review

## Performance Tips

1. Optimize bundle size by code splitting large components
2. Use lazy loading for pages not immediately needed
3. Optimize images and assets
4. Consider using native components for performance-critical parts

## Troubleshooting

### Common Issues
- **Blank screen on device**: Ensure `npm run build` was run before `npx cap sync`
- **Plugins not working**: Run `npx cap update` to sync plugin changes
- **HTTPS issues**: Configure CSP headers and network security config

### Debugging
- Android: Use Chrome DevTools (chrome://inspect)
- iOS: Use Safari Web Inspector

## Next Steps

1. Test the current setup with `npx cap open android`
2. Customize app icons and splash screens
3. Add native device features as needed
4. Perform thorough testing on physical devices
5. Prepare for app store submission