# Chronos - Cross-Platform Productivity App

## Project Setup

This is a cross-platform productivity app built with:
- **Frontend**: React 18 + Vite
- **Desktop**: Tauri v2
- **Mobile**: Capacitor 5 (Android)
- **Auth & DB**: Firebase (Google Auth + Firestore)
- **Styling**: Tailwind CSS v3
- **State**: Zustand

## Prerequisites

### Common Requirements
- Node.js 18+
- npm or yarn

### Desktop (Tauri)
- Rust and Cargo (`curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`)
- System dependencies for Tauri (Windows: Visual Studio, macOS: Xcode, Linux: `sudo apt install libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf`)

### Mobile (Android)
- Java 17+ (`sudo apt install openjdk-17-jdk`)
- Android SDK with cmdline-tools
- Set `ANDROID_HOME` and add to PATH

## Environment Variables

Create a `.env` file in the project root:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=000000000000
VITE_FIREBASE_APP_ID=1:000000000000:web:0000000000000000000000
```

## Development

```bash
# Install dependencies
npm install

# Run frontend only
npm run dev

# Run desktop app
npm run tauri:dev

# Sync mobile assets
npx cap sync android
```

## Build

### Frontend
```bash
npm run build
```

### Desktop (Tauri)
```bash
# .exe for Windows, .deb for Debian, .AppImage for Linux
npm run tauri:build
```

Output: `src-tauri/target/release/bundle/`

### Mobile (Android)
```bash
# Debug APK
cd android && ./gradlew assembleDebug

# Release APK (requires signing)
cd android && ./gradlew assembleRelease
```

Output: `android/app/build/outputs/apk/`

## Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Google Sign-In in Authentication
3. Create a Firestore database
4. Download `google-services.json` and place in `android/app/`
5. Update environment variables with your Firebase config

## Project Structure

```
chronos/
├── src/                    # React frontend
│   ├── components/         # UI components
│   ├── pages/             # Page views
│   ├── hooks/             # Custom hooks
│   ├── store/             # Zustand store
│   ├── firebase/          # Firebase config
│   ├── constants/          # Theme definitions
│   └── styles/            # Global CSS
├── src-tauri/             # Tauri desktop app
├── android/               # Capacitor Android app
├── capacitor.config.ts    # Capacitor config
├── tailwind.config.js    # Tailwind config
└── vite.config.js         # Vite config
```

## Build Output Locations

- Desktop: `src-tauri/target/release/bundle/`
- Android Debug: `android/app/build/outputs/apk/debug/`
- Android Release: `android/app/build/outputs/apk/release/`