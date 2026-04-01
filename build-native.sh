#!/bin/bash
# Script to build the BodyCheck app for native deployment

echo "Building BodyCheck for Native Deployment..."

# Build the web app
echo "Building web assets..."
npm run build

# Sync to native projects
echo "Syncing to native platforms..."
npx cap sync

# Open Android Studio for further development
echo "Opening Android Studio..."
npx cap open android

echo "Build process complete! You can now build the APK/AAB in Android Studio."