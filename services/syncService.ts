import * as Network from "expo-network";
import { triggerLocalNotification } from "../utils/notifications";
import { getUnsyncedAlerts, markAlertSynced } from "./dbService";
import { db } from "./firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

let netSubscription: { remove: () => void } | null = null;

export async function uploadAlertToFirebase(alert: {
  timestamp: string;
  latitude: number;
  longitude: number;
}) {
  await addDoc(collection(db, "alerts"), {
    timestamp: alert.timestamp,
    latitude: alert.latitude,
    longitude: alert.longitude,
    createdAt: serverTimestamp(),
  });
}

async function retryUploadOnce() {
  const unsynced: any[] = await getUnsyncedAlerts();
  if (unsynced.length === 0) return;

  console.log(`Retrying upload for ${unsynced.length} unsynced alert(s)...`);

  for (const alert of unsynced) {
    await uploadAlertToFirebase(alert);
    await markAlertSynced(alert.id);
    await triggerLocalNotification(
      "✅ Alert Synced",
      `Alert ${alert.id} uploaded successfully.`
    );
  }
}

export async function startRetryOnNetworkReconnect() {
  if (netSubscription) return; // already listening

  console.log("Checking initial network state...");

  // Immediate check if network is already connected
  const networkState = await Network.getNetworkStateAsync();
  if (networkState.isConnected) {
    console.log("Network is online — trying immediate upload...");
    await retryUploadOnce();
  }

  // Listen for future network state changes
  console.log("Listening for network changes...");
  netSubscription = Network.addNetworkStateListener(async (state) => {
    if (state.isConnected) {
      console.log("Network restored — retrying uploads...");
      try {
        await retryUploadOnce();
      } catch (err) {
        console.warn("Retry upload failed:", err);
      }
    }
  });
}

export function stopRetryOnNetworkReconnect() {
  if (netSubscription) {
    netSubscription.remove();
    netSubscription = null;
    console.log("Stopped listening for network changes.");
  }
}
