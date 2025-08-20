# AI Influencer App - Mobile

This is the mobile application for the AI Influencer App, built with React Native and Expo. It provides a cross-platform mobile interface for creating and managing virtual influencer personas on iOS and Android devices.

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Expo CLI: `npm install -g @expo/cli`
- Expo Go app on your phone (for testing)
- iOS Simulator (Mac only) or Android emulator (optional)

### Installation & Development

1. Navigate to the mobile directory:
   ```bash
   cd mobile
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Expo development server:
   ```bash
   npm start
   ```

   Or use specific platforms:
   ```bash
   npm run android  # Run on Android
   npm run ios      # Run on iOS (Mac only)
   npm run web      # Run in web browser
   ```

4. **Testing on Device:**
   - Install the Expo Go app from App Store or Google Play
   - Scan the QR code displayed in your terminal
   - The app will load on your device

5. **Testing on Simulator:**
   - Press `i` for iOS simulator (Mac only)
   - Press `a` for Android emulator
   - Press `w` for web browser

## 📚 Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator (Mac only)
- `npm run web` - Run in web browser

## 🏗️ Project Structure

```
mobile/
├── App.js           # Main application component
├── app.json         # Expo configuration
├── babel.config.js  # Babel configuration
├── package.json     # Dependencies and scripts
└── assets/          # Images and static assets (future)
```

## 🎯 Features

The mobile app currently includes:
- Welcome screen with app branding
- Feature roadmap display
- Responsive design for mobile devices
- Cross-platform compatibility (iOS/Android)

### Planned Features:
- Virtual influencer profile creation
- AI-generated content viewing
- Mobile-optimized image gallery
- Push notifications for content updates
- Offline content browsing
- Camera integration for profile photos

## 🔧 Configuration

The app is configured through `app.json` with:
- App name and branding
- Platform-specific settings
- Asset bundle configuration
- Splash screen and icon settings

## 📱 Platform Support

- **iOS**: iPhone and iPad support
- **Android**: Phone and tablet support  
- **Web**: Browser compatibility for testing

## 🔗 Backend Integration

This mobile app is designed to work with the AI Influencer App backend API. The app will connect to:
- Backend API: `http://localhost:5000` (development)
- Production API: TBD

## 🛠️ Development Tips

1. **Hot Reload**: Changes to React Native code will automatically reload
2. **Debugging**: Use React Developer Tools and Flipper
3. **Testing**: Test on multiple device sizes and orientations
4. **Performance**: Monitor bundle size and loading times

## 📦 Building for Production

To build the app for distribution:

1. **Android (APK/AAB):**
   ```bash
   expo build:android
   ```

2. **iOS (IPA):**
   ```bash
   expo build:ios
   ```

3. **Web:**
   ```bash
   expo export:web
   ```

## 🤝 Contributing

When adding new features:
1. Follow React Native and Expo best practices
2. Test on both iOS and Android platforms
3. Ensure responsive design for different screen sizes
4. Update this README with new features and dependencies

## 📞 Support

For mobile app questions:
- Check the [Expo documentation](https://docs.expo.dev/)
- Refer to [React Native docs](https://reactnative.dev/docs/getting-started)
- Create an issue in the main repository

## 🔧 Troubleshooting

**Common Issues:**
- If Metro bundler has issues, try: `expo start --clear`
- For iOS simulator issues, restart Xcode
- For Android emulator issues, check AVD Manager settings
- Network issues: Ensure devices are on same WiFi network