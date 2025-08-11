# Project Architecture – Secure Shield POC

## 1. Overview
The Secure Shield POC follows a modular architecture using Expo Router and SQLite for offline storage, with Firebase Firestore for cloud sync.

## 2. Folder Structure
```
.
├── app
│   ├── _layout.tsx         # Tab navigation layout
│   ├── index.tsx           # Home screen with SOS trigger
│   ├── history.tsx         # Displays alert history from SQLite
│   ├── settings.tsx        # SOS settings screen
│
├── components
│   └── SOSButton.tsx       # Custom large red SOS button
│
├── services
│   ├── db.ts               # SQLite database setup & queries
│   ├── firebaseConfig.ts   # Firebase configuration
│   ├── syncService.ts      # Sync unsynced alerts to Firestore
│   ├── networkService.ts   # Network status monitoring
│
├── assets
│   ├── mock_image.jpg      # Simulated captured image
│
├── utils
│   ├── location.ts         # Get GPS coordinates
│   ├── media.ts            # Simulate image/video capture
│
├── package.json
└── README.md
```

## 3. Data Flow
1. User triggers SOS → GPS + simulated image + timestamp collected.
2. Data stored locally in SQLite with `synced=0`.
3. Network listener detects online state → Syncs to Firestore → Marks `synced=1`.

## 4. Tech Choices
- **Expo Router Tabs** for navigation simplicity.
- **expo-sqlite** for offline persistence.
- **expo-location** for GPS coordinates.
- **expo-notifications** for local push alerts.
- **Firebase Firestore** for cloud storage.
