# Quick Setup Guide

## For Interviewers

This template provides the JavaScript/TypeScript code structure. Candidates will need to initialize the React Native project if native folders (`ios/` and `android/`) are missing.

### Option 1: Pre-initialized (Recommended)

Before the interview, run:

```bash
# Initialize React Native project (if not already done)
npx react-native@latest init TaskManager --template react-native-template-typescript

# Then replace the src/ folder with the template src/
# Or merge the files appropriately
```

### Option 2: Let Candidate Initialize

Provide this to candidates if needed:

```bash
# If native folders are missing, create a new RN project first
npx react-native@latest init TaskManager --skip-install

# Then copy this template's src/ folder into the new project
# And install dependencies
npm install
```

## For Candidates

### Quick Start (if project is pre-initialized)

```bash
npm install
cd ios && pod install && cd ..  # Mac only, for iOS
npm start
npm run ios      # or npm run android
```

### Troubleshooting

- **"Command not found: pod"**: Install CocoaPods: `sudo gem install cocoapods`
- **Metro bundler won't start**: `npm start -- --reset-cache`
- **Build errors**: Try cleaning: `cd ios && xcodebuild clean && cd ..` (iOS) or `cd android && ./gradlew clean && cd ..` (Android)

