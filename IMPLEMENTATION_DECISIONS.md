# Implementation Decisions – Secure Shield POC

## 1. Tech Stack

- **React Native (Expo, TypeScript)** – Cross-platform mobile app.
- **expo-sqlite** – Local storage for offline-first architecture.
- **Firebase Firestore** – Remote alert storage.
- **expo-location** – GPS coordinates.
- **expo-notifications** – Push notification simulation.
- **expo-network** – To detect network connectivity (online/offline).

## 2. Offline-First Strategy

- Alerts are stored in SQLite with `synced = 0` when offline.
- A network listener checks connectivity (expo-network).
- When online, unsynced alerts are pushed to Firestore, then marked `synced = 1`.

## 3. Mock AI Trigger

- Instead of real background audio ML processing, a button simulates an AI trigger.
- Keeps POC implementation light while demonstrating integration points.

## 4. Media Simulation

- No actual media is uploaded to Firebase (privacy & simplicity).
- `expo-assets` used for mock image capture demonstration.

## 5. UI Design

- Minimal screens using Expo Router tabs:
  - **Home** – Big red SOS button.
  - **History** – Shows SQLite alert list.
  - **Settings** – Configure SOS preferences.

## 6. Deployment

- Designed for easy testing with Expo Go or APK build.
- No production-level authentication or encryption (out of POC scope).
