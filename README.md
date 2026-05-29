# Start development server
npx expo start

# Clear cache and start
npx expo start -c

# Run on Android
npx expo start --android

# Run on iOS (Mac only)
npx expo start --ios

# Build APK for production
eas build -p android --profile preview

# Install new package
npx expo install package-name

# Update Expo CLI
npm install -g expo-cli

# Check connected devices
adb devices
------------------------------------------------
Method 1: USB Debugging (Physical Device)
bash
# 1. Connect Android phone via USB
# 2. Enable USB debugging on phone
# 3. Verify connection
adb devices

# 4. Start Expo
npx expo start

# 5. Scan QR code with Expo Go app
# Or press 'a' to run on connected Android
--------------------------------------------------
nstall Navigation Packages
bash
# Core navigation packages
npx expo install @react-navigation/native
npx expo install @react-navigation/stack
npx expo install react-native-screens
npx expo install react-native-safe-area-context
npx expo install react-native-gesture-handler

# Storage and icons
npx expo install @react-native-async-storage/async-storage
npx expo install react-native-vector-icons
-------------------------------------------------------
# Development Environment & Tools
Hardware & Software Used:
Tool	Version/Purpose
VS Code	Code Editor
SDK 54
Expo	React Native development framework 54V
React Native	0.81.5
Node.js	v18+
Android Phone	USB Debugging enabled
Expo Go App	Mobile app for testing
