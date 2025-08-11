# Secure Shield – React Native POC

A proof-of-concept emergency response app built with **React Native (Expo)**, **SQLite**, and **Firebase Firestore**.
This POC simulates a citizen distress signal system with **offline-first architecture** and **mock AI triggers**.

---

## Features

- **Double press power button simulation** (via UI button) to trigger SOS.
- **Background audio listener simulation** (mock AI trigger via button press).
- **GPS coordinate capture** (using expo-location).
- **Silent image/video capture simulation**.
- **Offline storage** in SQLite and **retry upload** to Firebase Firestore.
- **Push notification simulation** (local).
- **Minimal UI**:
  - Home (SOS trigger)
  - SOS Settings
  - Alert History
- **Optional Firebase backend** for SOS data.

---

## Installation

```bash
# Clone repository
git clone git@github.com:iamarjunsharma/secure-shield-poc.git
cd secure-shield-poc

# Install dependencies
npm install

# Start project
npx expo start
```

---

## Running on Emulator

```bash
# Run on emulator
npx expo start
```

---

## Testing API with Postman

- Firestore URL: `https://firestore.googleapis.com/v1/projects/shield-poc/databases/(default)/documents/alerts`
- Method: `GET` to view alerts

---

## Folder Structure

See [ARCHITECTURE.md](ARCHITECTURE.md) for detailed breakdown.

---

## Implementation Decisions

See [IMPLEMENTATION_DECISIONS.md](IMPLEMENTATION_DECISIONS.md) for detailed breakdown.

---
